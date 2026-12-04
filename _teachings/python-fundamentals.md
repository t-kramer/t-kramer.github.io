---
title: Python Fundamentals for Architecture Students
code: ARCH 298
level: MS Architecture & Building Science
institution: University of California, Berkeley, College of Environmental Design
location: Berkeley, CA
period: Fall 2025
role: Lecturer
importance: 1
description: >
  An introduction to Python programming fundamentals for architecture students, covering the basics of Python for
  data handling and analysis in a design and building science context.
materials:
  - name: Lecture slides
    type: slides
    file: assets/pdf/teaching/python-fundamentals/python-fundamentals.pdf
  - name: Workshop notebook
    type: notebook
    file: assets/jupyter/python-fundamentals-notebook.html # bin/export-notebook from the course repo
    source: https://github.com/CenterForTheBuiltEnvironment/arch-298-energy-modelling-with-python/blob/main/python-fundamentals-notebook.ipynb
    description: the examples and exercises from the lecture, with their outputs
  - name: Official Python tutorial
    type: link
    url: https://docs.python.org/3/tutorial/
  - name: pandas documentation
    type: link
    url: https://pandas.pydata.org/docs/
  - name: Matplotlib documentation
    type: link
    url: https://matplotlib.org/stable/contents.html
  - name: Automate the Boring Stuff with Python
    type: link
    url: https://automatetheboringstuff.com/
---

## What the lecture covers

Python is a simple, general-purpose and open-source language, and in architecture, engineering and construction it is
increasingly where design work meets data: parametric and generative design in Rhino and Grasshopper, automation in
CAD/BIM tools such as Revit and Blender, data-driven design decisions based on climate, material and energy data,
energy and daylight simulation, and digital fabrication. The lecture introduces the language with examples from
buildings throughout, such as room areas, building types and energy use.

1. **The basics**: variables and types, lists and dictionaries, logical statements, conditional execution with
   `if`/`elif`/`else`, loops, and reusing code with functions and modules.
2. **Handling data with pandas**: working with structured data in DataFrames, from file formats such as CSV and Excel.
3. **Visualising data with Matplotlib**: the anatomy of a figure and the common plot types.

It closes with short exercises for students to try themselves: computing the total floor area of a list of rooms,
filtering rooms by size, and calculating, filtering and plotting monthly energy use and temperatures in a DataFrame.
