# Phishing Detection AI Model

A machine learning project that detects phishing websites/emails using a trained AI model. Built using Python and Flask, this project allows you to predict phishing attempts with high accuracy.

## Features

- Trains an AI model to detect phishing.
- Uses vectorizer and model pickle files for predictions.
- REST API built with Flask for easy integration.
- Easy to deploy and extend for web applications.

## Project Structure

aimodel/
│
├── phishing_api/
│ ├── app.py # Flask API entry point
│ ├── phishing_model.pkl # Trained ML model
│ └── vectorizer.pkl # TF-IDF or feature vectorizer
│
├── defcom-frontend/ # Frontend (if used as a submodule)
│
└── README.md
