# Project Specification: Recipe Manager

## Overview
Build a full-stack Recipe Manager web application that allows users to create, list, view, edit, and delete recipes, seeded with 10 initial recipes.

## Core Functional Requirements
1. **Seed Data (10 Recipes):** On initial startup (if the database/storage is empty), pre-populate the system with 10 distinct, realistic recipes.
2. **Create Recipe:** Users can add a new recipe containing:
   - `name` (String, required)
   - `ingredients` (Array of strings, required)
   - `steps` (Array of strings, required)
   - `prepTime` (Integer, in minutes, required)
3. **List Recipes:** Display a clean overview of all saved recipes showing at least the recipe name and prep time.
4. **View Recipe Details:** Clicking a recipe opens a detailed view displaying its name, prep time, full list of ingredients, and step-by-step cooking instructions.
5. **Edit Recipe:** Users can update an existing recipe's `ingredients`, `steps`, or `prepTime` (and optionally `name`).
6. **Delete Recipe:** Users can remove a recipe from the list with immediate UI reflection.

## Data Schema
```json
{
  "id": "string | number",
  "name": "string",
  "ingredients": ["string"],
  "steps": ["string"],
  "prepTime": 30
}