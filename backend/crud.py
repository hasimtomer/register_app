from sqlalchemy.orm import Session
from passlib.context import CryptContext
import models, schemas

# ---------------- PASSWORD CONTEXT ----------------
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# ---------------- CREATE USER ----------------
def create_user(db: Session, user: schemas.Register):
    # Normalize email
    email = user.email.strip().lower()
    hashed_password = pwd_context.hash(user.password)
    db_user = models.User(
        name=user.name,
        email=email,
        password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user
# ---------------- GET USER BY EMAIL ----------------
def get_user_by_email(db: Session, email: str):
    """
    Retrieve user by email
    """
    return db.query(models.User).filter(models.User.email == email).first()

# ---------------- AUTHENTICATE USER ----------------
def authenticate_user(db: Session, email: str, password: str):
    email = email.strip().lower()  # normalize
    user = get_user_by_email(db, email)
    if not user:
        return None
    if not pwd_context.verify(password, user.password):
        return None
    return user

# ---------------- GET USER BY ID ----------------
def get_user(db: Session, user_id: int):
    """
    Retrieve user by ID
    """
    return db.query(models.User).filter(models.User.id == user_id).first()
