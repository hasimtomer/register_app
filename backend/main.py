from fastapi import FastAPI, Depends, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, schemas, crud
from database import engine, get_db
from auth import create_jwt, decode_jwt

models.User.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- REGISTER ----------------
@app.post("/register", response_model=schemas.UserOut)
def register(user: schemas.Register, db: Session = Depends(get_db)):
    if crud.get_user_by_email(db, user.email):
        raise HTTPException(status_code=400, detail="Email already registered")
    new_user = crud.create_user(db, user)
    return new_user

# ---------------- LOGIN ----------------
@app.post("/login")
def login(user: schemas.Login, db: Session = Depends(get_db)):
    print("Login attempt:", user.email, user.password)  # debug
    db_user = crud.authenticate_user(db, user.email, user.password)
    if not db_user:
        print("Authentication failed")
        raise HTTPException(status_code=401, detail="Invalid credentials")
    print("Authentication succeeded")
    token = create_jwt({"user_id": db_user.id})
    return {"access_token": token}

# ---------------- DASHBOARD ----------------
@app.get("/dashboard", response_model=schemas.UserOut)
def dashboard(authorization: str = Header(...), db: Session = Depends(get_db)):
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid token")
    
    token = authorization.split(" ")[1]
    payload = decode_jwt(token)
    user_id = payload.get("user_id")
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    user = crud.get_user(db, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return user
