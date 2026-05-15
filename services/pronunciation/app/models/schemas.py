from typing import List, Dict, Optional
from pydantic import BaseModel

class PhonemeScore(BaseModel):
    phoneme: str
    score: float
    offsetMs: int
    durationMs: int

class WordScore(BaseModel):
    word: str
    score: float
    offsetMs: int
    durationMs: int
    errorType: Optional[str]

class PronunciationResult(BaseModel):
    overallScore: float
    accuracyScore: float
    fluencyScore: float
    prosodyScore: float
    completenessScore: float
    recognizedText: str
    words: List[WordScore]
    phonemes: List[PhonemeScore]
