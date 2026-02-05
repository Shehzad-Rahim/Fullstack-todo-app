"""JWT verification and authorization dependencies."""

from typing import Annotated

import jwt
from jwt.exceptions import ExpiredSignatureError, InvalidTokenError
from fastapi import Depends, HTTPException, Path, status
from fastapi.security import OAuth2PasswordBearer

from app.core.config import settings

# OAuth2 scheme for Bearer token extraction from Authorization header
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")


async def get_current_user_id(
    token: Annotated[str, Depends(oauth2_scheme)]
) -> str:
    """Extract and verify user ID from JWT.

    Verifies:
    - Token signature using BETTER_AUTH_SECRET
    - Token expiration (with 30s leeway for clock skew)
    - Presence of 'sub' claim

    Returns:
        User ID from JWT 'sub' claim

    Raises:
        HTTPException 401: If token is missing, invalid, or expired
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(
            token,
            settings.better_auth_secret,
            algorithms=["HS256"],
            leeway=30,  # 30 second tolerance for clock skew
        )
        user_id: str | None = payload.get("sub")

        if user_id is None or user_id == "":
            raise credentials_exception

        return user_id

    except ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except InvalidTokenError:
        raise credentials_exception


async def verify_user_ownership(
    user_id: Annotated[str, Path(description="User ID from URL path")],
    current_user_id: Annotated[str, Depends(get_current_user_id)],
) -> str:
    """Verify the authenticated user matches the requested resource owner.

    Compares the user_id from the URL path against the sub claim from the JWT.

    Returns:
        Verified user ID

    Raises:
        HTTPException 403: If user IDs do not match
    """
    if user_id != current_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this resource",
        )
    return current_user_id


# Type aliases for clean route signatures
CurrentUserId = Annotated[str, Depends(get_current_user_id)]
VerifiedUserId = Annotated[str, Depends(verify_user_ownership)]
