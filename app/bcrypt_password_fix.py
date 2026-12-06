# bcrypt_password_fix.py — REMOVE FROM REPOSITORY

# This file appears to be a one-off migration script.
# It should NOT be committed to version control.

# If you need to keep it:
# 1. Move to a migrations/ directory
# 2. Add to .gitignore
# 3. Document it in a CHANGELOG

# Example of what this file likely contains (DO NOT USE AS-IS):
import bcrypt

def fix_password_hash(user_id: str, raw_password: str) -> str:
    """Fix a bcrypt password hash for a user."""
    hashed = bcrypt.hashpw(
        raw_password.encode("utf-8"),
        bcrypt.gensalt()
    )
    return hashed.decode("utf-8")

# IMPORTANT: Never commit password migration scripts to version control.
# They may contain raw passwords or sensitive data.
# Run them once, then delete them.
