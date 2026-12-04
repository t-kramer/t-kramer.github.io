---
title: "Personal Thermal Comfort in Dynamic Indoor Environments"
description: "For my PhD research I explored how low-cost sensing, field data and simulation can account for individual differences in thermal comfort in building design."
topics: [thermal-comfort]
importance: 16
img: "assets/img/projects/phd-cover-image.png"
role: "Lead Researcher"
period: "2019 – 2024"
status: completed
collaborators: "Veronica Garcia Hansen, Sara Omrani (Queensland University of Technology)"
funder: "QUT Postgraduate Research Award, Building 4.0 CRC top-up scholarship"
links:
  - name: "Thesis"
    url: https://doi.org/10.5204/thesis.eprints.246103
---

We spend 90% of our lifetime in buildings. However, for many, this time in indoor environments is characterised by discomfort and dissatisfaction. Achieving optimal thermal comfort for occupants remains a paramount challenge, particularly in the context of climate change. My PhD presents a comprehensive exploration of personal thermal comfort in dynamic indoor environments and investigates how advanced technologies such as data science, machine learning (ML) and low-cost IoT can be used to overcome existing problems of thermal comfort modelling in the building design process. The thesis received a **2024 QUT Outstanding Doctoral Thesis Award**.

### 1. The climateBOX

In its initial phase, this research introduced the [climateBOX](/projects/climatebox/), a low-cost, open-source device for personal thermal comfort monitoring. The climateBOX is a versatile sensor unit that enables reliable collection of spatially resolved indoor environmental data in buildings. It was designed for novice users and includes comprehensive documentation that guides through assembly, calibration and deployment. The development of the climateBOX and its associated open-source platform facilitates access to affordable comfort monitoring technology across the research community.

<div class="row justify-content-sm-center">
  <div class="col-sm-12 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/dissertation-1.png" title="climateBOX" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">The climateBOX.</div>

### 2. Personal differences in thermal comfort

In the second phase, the focus shifted to exploring spatial variability in thermal conditions and individual differences in thermal perception. In a comprehensive field study, the climateBOX was deployed in 13 open-plan office buildings across Brisbane, Australia. Continuous and personalised indoor environmental monitoring, coupled with a longitudinal post-occupancy survey, highlighted the limitations of conventional thermal comfort indices like the Predicted Mean Vote (PMV) in predicting individual comfort. The findings emphasised the significance of spatial thermal variability and personal thermal perception. Moreover, they highlighted ongoing issues in the studied buildings, e.g. overcooling, which contributed to growing dissatisfaction with indoor environmental quality in office spaces.

<div class="row justify-content-sm-center">
  <div class="col-sm-12 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/publication_preview/field-study.png" title="Field study" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">The field study.</div>

### 3. Spatial Thermal Autonomy

In the final phase, this dissertation challenged traditional thermal comfort modelling methods and aimed to address the inadequate representation of comfort diversity in building design. It introduced a data-driven comfort modelling method that integrates grid-based thermal simulations and a personalised classification scheme with the incorporation of personal comfort systems (PCS) into simulation workflows, and proposed a novel metric for long-term thermal comfort assessment: spatial Thermal Autonomy (sTA). Preliminary results highlighted the potential of leveraging spatial data and PCS to create dynamic indoor environments that allow for individual adaptation and control.

Overall, this PhD offers a new perspective on the integration of open science, data-driven methods and low-cost IoT in rethinking the role of thermal comfort in contemporary building design. It highlights the importance of accommodating individual preferences and variations in indoor spaces, which can ultimately contribute to more satisfying and efficient indoor environments.

### Publications

- **Kramer, T.**, Garcia-Hansen, V., Omrani, S., Nik, V. M., & Chen, D. (2021). A machine learning approach to enhance indoor thermal comfort in a changing climate. _Journal of Physics: Conference Series_, 2042, 012070. [doi:10.1088/1742-6596/2042/1/012070](https://doi.org/10.1088/1742-6596/2042/1/012070)
- **Kramer, T.**, Garcia-Hansen, V., & Omrani, S. (2023). climateBOX: a low-cost and open-source monitoring device for personal thermal comfort evaluation. _Energy and Buildings_, 112830. [doi:10.1016/j.enbuild.2023.112830](https://doi.org/10.1016/j.enbuild.2023.112830)
- **Kramer, T.**, Garcia-Hansen, V., Omrani, S., Zhou, J., & Chen, D. (2023). Personal differences in thermal comfort perception: Observations from a field study in Brisbane, Australia. _Building and Environment_, 245, 110873. [doi:10.1016/j.buildenv.2023.110873](https://doi.org/10.1016/j.buildenv.2023.110873)
- **Kramer, T.**, Schiavon, S., & Garcia-Hansen, V. (2024). Spatial Thermal Autonomy (sTA): A new metric for enhancing building design towards comfort, heat resilience and energy autonomy. _Comfort at the Extremes (CATE) 2024_.

### Tools

- **[climateBOX](https://github.com/t-kramer/climateBOX)**: open-source, low-cost thermal comfort monitoring unit.
- **[CBE Chart Library](https://centerforthebuiltenvironment.github.io/chart-library/)**: started as comfortDAT during the PhD and became an open-source gallery of typical charts used in building science research.
