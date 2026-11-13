---
layout: page
title: NV & airborne transmission
description: Minimising airborne transmission of micro-particles by indoor air distribution control.
img: assets/img/projects/nv-thumb.png
importance: 2
category: research
---

Natural ventilation can be an effective strategy to minimise the airborne transmission of pathogenic micro-particles in indoor environments. Unfortunately, an accurate assessment of indoor air flow usually requires complex CFD simulation software. This complicates the evaluation of natural ventilation strategies, in particular for inexperienced CFD users.

In this project, led by [Dr Sara Omrani](https://www.qut.edu.au/about/our-people/academic-profiles/s.omrani), we trained a machine learning model on indoor air distribution data created by simulating numerous window/room configurations, linking OpenFOAM with parametric design software. Each scenario produced a detailed mesh of CFD results, which was then used to train the model to make design recommendations based on the input geometry within seconds.

<div class="row">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/ecr-a.png" title="ECR poster" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/ecr-b.png" title="ECR poster" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/ecr-c.png" title="ECR poster" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="row">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/ecr-d.png" title="ECR poster" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/ecr-e.png" title="ECR poster" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/ecr-f.png" title="ECR poster" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  A selection of posters presented at the annual QUT Early Career Researchers Symposium in 2021.
</div>

So far, we have only tested a limited number of parameters and scenarios, and aim to generate larger CFD-based datasets to extend the capabilities of the model.
