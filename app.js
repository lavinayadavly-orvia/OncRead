const treatments = [
  {
    id: "pimicotinib-pimjetmi-tgct", short: "Pimjetmi", name: "Pimicotinib for Symptomatic TGCT", cancer: "Tenosynovial giant cell tumor",
    setting: "Adults with symptomatic TGCT for whom surgery may worsen functional limitation or cause severe morbidity", company: "EMD Serono", phase: "Randomized Phase III; FDA approved",
    impact: "High for systemic treatment of unresectable or surgery-limited disease", impactGroup: "high", maturity: 99, impactScore: 88,
    eventDate: "2026-11-10",
    headline: "ORR 56% vs 3.2%", headlineNote: "Week 25 by blinded independent central review; median DoR not reached",
    benefit: "FDA approved pimicotinib for adults with symptomatic tenosynovial giant cell tumor when surgery may worsen functional limitation or cause severe morbidity. In MANEUVER, blinded independent central review found a week-25 objective response in 56% of patients receiving pimicotinib versus 3.2% with placebo, with prespecified improvements in range of motion, pain, and physical function.",
    safety: "The most common adverse reactions occurring in more than 20% were pruritus, rash, facial or periorbital edema, fatigue, nausea, headache, and peripheral edema. The label warns about hepatotoxicity, embryo-fetal toxicity, and increased serum creatinine without an effect on renal function.",
    cost: "Branded oral therapy with hepatic and other safety monitoring; no official indication-specific US course price was reported in the FDA notice", indiaPrice: "No official India price, reimbursement decision, procurement figure, patient-assistance terms, or cost-effectiveness result was reported or verified.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India authorization unverified", launch: "FDA approval 10 November 2026",
    indiaCaveat: "No CDSCO authorization, official India launch date, price, reimbursement decision, procurement action, distribution pathway, or India-specific outcome evidence for pimicotinib in TGCT was verified.",
    limitations: "TGCT is a rare, locally aggressive tumor, and the pivotal evidence used tumor response and functional outcomes rather than overall survival. Surgery remains central when it can be performed without unacceptable morbidity. The placebo-controlled portion was limited to 24 weeks; longer-term comparative durability, rare toxicity, hepatic monitoring, and real-world treatment sequencing require continued follow-up.",
    detailSections: [
      ["Event date / geography", "10 November 2026 FDA approval - United States. Project Orbis included Australia, Canada, Israel, Switzerland, and the United Kingdom, with the EMA participating as an observer; other regional reviews must not be treated as approvals.", "wide"],
      ["Population / sample", "MANEUVER was an international randomized, double-blind study in adults with symptomatic TGCT for whom surgery could cause worsening functional limitation or severe morbidity.", "wide"],
      ["Comparator", "Pimicotinib 50 mg orally once daily versus placebo, randomized 2:1 during the 24-week double-blind portion.", "wide"],
      ["Primary endpoint", "Objective response rate at week 25 by blinded independent central review, with response duration and prespecified patient-reported and functional measures providing additional evidence.", "wide"],
      ["Effect size detail", "ORR was 56% (95% CI 42-68) with pimicotinib versus 3.2% (95% CI 0.1-17) with placebo. Median duration of response was not reached; 91% of responders maintained response for at least six months and 77% for at least 12 months.", "wide"],
      ["Function and symptoms", "Prespecified analyses showed statistically significant improvements in range of motion, pain, and PROMIS physical function. These outcomes are clinically relevant in a disease where tumor location can impair mobility and surgery can itself cause morbidity.", "wide"],
      ["Safety / monitoring", "Common reactions included pruritus, rash, facial or periorbital edema, fatigue, nausea, headache, and peripheral edema. The prescribing information warns about hepatotoxicity and embryo-fetal toxicity and notes increased serum creatinine without impaired renal function.", "wide"],
      ["Decision boundary", "The approval applies to symptomatic TGCT when surgery may worsen function or cause severe morbidity. It does not displace surgery for readily resectable disease, establish an overall-survival benefit, or establish authorization or access in India.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/cancer-approvals/fda-approves-pimicotinib-symptomatic-tenosynovial-giant-cell-tumor",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "Peer-reviewed MANEUVER publication", url: "https://pubmed.ncbi.nlm.nih.gov/41796601/" },
      { label: "ClinicalTrials.gov MANEUVER registry", url: "https://clinicaltrials.gov/study/NCT05804045" },
      { label: "EMD Serono two-year MANEUVER update", url: "https://www.emdserono.com/us-en/company/news/press-releases/pimicotinib-two-year-data-10-26-2026.html" }
    ]
  },
  {
    id: "talazoparib-enzalutamide-talapro3-mapmns", short: "Talzenna + Xtandi", name: "Talazoparib + Enzalutamide for HRR-Mutated mAPMN/S Prostate Cancer", cancer: "Prostate cancer",
    setting: "Adults with HRR gene-mutated metastatic androgen pathway modulation-naive or -sensitive prostate cancer", company: "Pfizer; enzalutamide jointly commercialized with Astellas in the US", phase: "Randomized Phase III; FDA approved",
    impact: "High for biomarker-selected first-line metastatic disease", impactGroup: "high", maturity: 99, impactScore: 91,
    eventDate: "2026-10-26",
    headline: "FDA approval in earlier metastatic disease", headlineNote: "rPFS HR 0.48 (95% CI 0.36-0.65); OS immature",
    benefit: "FDA approved talazoparib plus enzalutamide for adults with HRR gene-mutated metastatic androgen pathway modulation-naive or -sensitive prostate cancer, also called metastatic hormone-sensitive or castration-sensitive prostate cancer. The indication requires an FDA-authorized HRR test and moves the PARP-androgen-receptor combination into an earlier metastatic setting.",
    safety: "In TALAPRO-3, the most common treatment-emergent events with the combination were anemia, fatigue, decreased neutrophil count, and asthenia. Grade 3 or higher anemia occurred in 51% versus 3%, and 5% discontinued talazoparib because of anemia. The label warns about MDS/AML, myelosuppression, and embryo-fetal toxicity; blood-count monitoring and dose modification are required.",
    cost: "Two branded oral therapies plus continuous androgen-deprivation therapy, companion-diagnostic testing, and hematologic monitoring; no official indication-specific US course price was reported in the approval notice", indiaPrice: "No official India regimen price, reimbursement decision, procurement figure, patient-assistance terms, or cost-effectiveness result for this indication was reported or verified.",
    indiaStatus: "not-launched", indiaLabel: "US approved; exact India indication unverified", launch: "FDA approval 26 October 2026",
    indiaCaveat: "No CDSCO authorization for this exact HRR-mutated mAPMN/S indication, official India launch date, companion-diagnostic pathway, regimen price, reimbursement decision, procurement action, or India-specific outcome evidence was verified. Component availability for other uses does not establish authorization for this regimen.",
    limitations: "Overall survival remains immature. The approval applies only to tumors with specified HRR gene mutations detected by an FDA-authorized test and should not be extrapolated to biomarker-unselected disease. Severe anemia and transfusion burden are clinically important, and the trial does not establish superiority over every contemporary treatment sequence or triplet strategy.",
    detailSections: [
      ["Event date / geography", "26 October 2026 FDA approval - United States. The review used Project Orbis with Australia and Canada, where reviews were ongoing at the time of the FDA notice; an EMA application was also under review.", "wide"],
      ["Population / sample", "TALAPRO-3 enrolled 599 adults with HRR gene-mutated mAPMN/S prostate cancer after no more than three months of ADT, with or without an approved androgen-receptor-pathway inhibitor. Sites included the United States, Canada, Europe, South America, and Asia-Pacific.", "wide"],
      ["Comparator", "Talazoparib 0.5 mg once daily plus enzalutamide 160 mg once daily versus placebo plus enzalutamide, with continuous ADT in both groups.", "wide"],
      ["Primary endpoint", "Investigator-assessed radiographic progression-free survival using RECIST 1.1 for soft tissue and PCWG3 criteria for bone; overall survival was an additional efficacy endpoint.", "wide"],
      ["Effect size detail", "Median rPFS was not reached (95% CI not reached-not reached) versus 45.8 months (95% CI 37.7-not reached), HR 0.48 (95% CI 0.36-0.65), p<0.0001. Pfizer reported an estimated 77% of combination recipients progression-free at three years. Overall survival was immature.", "wide"],
      ["Biomarker / companion diagnostics", "Eligible HRR alterations included ATM, ATR, BRCA1, BRCA2, CDK12, CHEK2, FANCA, MLH1, MRE11A, NBN, PALB2, and RAD51C. FDA-authorized testing is required; FoundationOne CDx and FoundationOne Liquid CDx were already approved companion diagnostics.", "wide"],
      ["Safety / monitoring", "Grade 3 or higher anemia occurred in 51% versus 3%; 5% discontinued talazoparib because of anemia. Monitor blood counts monthly and manage prolonged cytopenias according to the label. MDS/AML, myelosuppression, reproductive toxicity, renal dosing, and enzalutamide-associated neurologic, fall, fracture, cardiovascular, and interaction risks remain relevant.", "wide"],
      ["Decision boundary", "This approval is biomarker-selected and distinct from the small ZZ-FIRST biomarker-unselected Phase II signal already tracked in the dashboard. It does not validate routine talazoparib use in HRR-unselected metastatic hormone-naive prostate cancer.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-talazoparib-enzalutamide-metastatic-androgen-pathway-modulation-naive-or-sensitive",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "Pfizer approval and TALAPRO-3 safety release", url: "https://www.pfizer.com/news/press-release/press-release-detail/pfizers-talzenna-plus-xtandi-fda-approved-earlier" },
      { label: "ClinicalTrials.gov TALAPRO-3 registry", url: "https://clinicaltrials.gov/study/NCT04821622" },
      { label: "Peer-reviewed TALAPRO-3 publication", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2604126" }
    ]
  },
  {
    id: "dostarlimab-azur1-rectal-cancer", short: "Jemperli", name: "Dostarlimab for dMMR/MSI-H Locally Advanced Rectal Cancer", cancer: "Rectal cancer",
    setting: "Previously untreated Stage II/III locally advanced rectal cancer with dMMR or MSI-H", company: "GSK", phase: "Single-arm Phase II; FDA accelerated approval",
    impact: "Very high for biomarker-selected organ preservation", impactGroup: "high", maturity: 99, impactScore: 96,
    eventDate: "2026-10-19",
    headline: "FDA accelerated approval", headlineNote: "47% centrally reviewed sustained cCR at 12 months; 95% CI 27-56",
    benefit: "FDA granted accelerated approval to dostarlimab for adults with previously untreated Stage II/III dMMR or MSI-H locally advanced rectal cancer. Patients with a clinical complete response can enter intensive non-operative surveillance, creating an approved immunotherapy-first organ-preservation pathway while confirmatory clinical benefit remains required.",
    safety: "The prescribing information warns about immune-mediated adverse reactions, infusion-related reactions, complications of allogeneic hematopoietic stem-cell transplantation, and embryo-fetal toxicity. FDA's approval notice did not provide a complete numerical adverse-event table for the AZUR-1 population.",
    cost: "Nine intravenous doses plus intensive MRI, endoscopy, CT, and clinical surveillance; official course cost not reported in the FDA notice", indiaPrice: "No official India price for this nine-cycle LARC regimen, CDSCO authorization, reimbursement decision, procurement figure, or announced India launch date was verified.",
    indiaStatus: "not-launched", indiaLabel: "US accelerated approval; India indication unverified", launch: "FDA accelerated approval 19 October 2026",
    indiaCaveat: "Dostarlimab may be available in India for other indications, but no CDSCO authorization, official launch, reimbursement, procurement pathway, validated local non-operative surveillance program, or India-specific evidence for this LARC indication was verified.",
    limitations: "Accelerated approval rests on two single-arm studies and a sustained clinical complete-response endpoint rather than randomized disease-free or overall survival. Central and investigator cCR estimates differed, 38 AZUR-1 patients with centrally assessed cCR had less than 12 months of follow-up, near-complete response was common, some patients proceeded to surgery or chemoradiation, and intensive surveillance and salvage capacity are essential.",
    detailSections: [
      ["Event date / geography", "19 October 2026 FDA accelerated approval - United States; Project Orbis reviews remain ongoing in Canada, Israel, Switzerland, and the United Kingdom.", "wide"],
      ["Population / sample", "AZUR-1 enrolled 154 adults with previously untreated, histologically confirmed, Stage II/III MSI-H or dMMR locally advanced rectal cancer. FDA also reviewed a 50-patient investigator-led multicenter study (NCT04165772).", "wide"],
      ["Comparator", "No concurrent comparator in either supporting study. Patients received dostarlimab 500 mg intravenously every three weeks for up to nine cycles, with standard-care evaluation for incomplete response, recurrence, or progression.", "wide"],
      ["Primary endpoint", "Independent-central-review sustained clinical complete response for 12 months from the first post-treatment assessment showing cCR. Response assessment combined endoscopy, rectal MRI, and CT imaging.", "wide"],
      ["Effect size detail", "Among 116 centrally evaluable AZUR-1 patients, cCR12 was 47% (95% CI 27-56) and ORR was 79% (95% CI 71-85). Investigator-assessed cCR12 was 68% (95% CI 60-76) in 144 evaluable patients. In the 50-patient investigator-led study, cCR12 was 93% (95% CI 82-99) and ORR was 100% (95% CI 93-100).", "wide"],
      ["Treatment disposition", "Of 154 AZUR-1 patients, 110 (71%) received dostarlimab alone without additional treatment or progression; 26 (17%) underwent surgery with or without additional therapy; 13 (8%) received systemic therapy or radiation; one progressed without further treatment; and four withdrew or were lost to follow-up.", "wide"],
      ["Surveillance / salvage", "Patients with cCR entered multimodal surveillance every four months for two years and every six months thereafter. Fifteen patients underwent surgery after dostarlimab alone for imaging-suspected incomplete response; 12 had pathologic complete response, underscoring response-classification uncertainty.", "wide"],
      ["Regulatory status", "FDA accelerated approval with priority review, breakthrough therapy designation, Real-Time Oncology Review, Assessment Aid, and Project Orbis. Continued approval may depend on verification and description of clinical benefit.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-grants-accelerated-approval-dostarlimab-locally-advanced-rectal-cancer",
    sourceLabel: "FDA accelerated-approval notice",
    supportingSources: [
      { label: "ClinicalTrials.gov AZUR-1 registry", url: "https://clinicaltrials.gov/study/NCT05723562" },
      { label: "ClinicalTrials.gov investigator-led study", url: "https://clinicaltrials.gov/study/NCT04165772" }
    ]
  },
  {
    id: "anktiva-bcg-papillary-nmibc", short: "Anktiva + BCG", name: "Anktiva + BCG for BCG-Unresponsive NMIBC", cancer: "Bladder cancer",
    setting: "Adults with BCG-unresponsive non-muscle-invasive bladder cancer, including high-grade papillary-only disease", company: "Altor BioScience / ImmunityBio", phase: "FDA-approved label expansion; efficacy extrapolation",
    impact: "High for bladder-preservation decisions", impactGroup: "high", maturity: 99, impactScore: 86,
    eventDate: "2026-10-14",
    headline: "FDA label now includes papillary-only disease", headlineNote: "Expansion extrapolated from the prior 77-patient CIS cohort",
    benefit: "FDA expanded the Anktiva plus BCG indication from BCG-unresponsive NMIBC with carcinoma in situ, with or without papillary tumors, to all adults with BCG-unresponsive NMIBC, including high-grade papillary-only disease. This creates the first FDA-approved drug indication that explicitly includes BCG-unresponsive papillary-only NMIBC and broadens a bladder-preserving option beyond the prior CIS population.",
    safety: "The most common adverse reactions or laboratory abnormalities occurring in at least 15% were increased creatinine, dysuria, hematuria, urinary frequency, urgency, urinary tract infection, increased potassium, musculoskeletal pain, chills, and pyrexia. The label warns that delaying cystectomy can permit lethal metastatic bladder cancer; cystectomy should be reconsidered if high-grade disease persists after a second induction course.",
    cost: "Commercial intravesical biologic plus BCG; no official expanded-indication US course cost was reported or verified", indiaPrice: "No official India price, reimbursement decision, procurement figure, patient-assistance terms, or cost-effectiveness result for Anktiva plus BCG was reported or verified.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India indication unverified", launch: "FDA expanded indication 14 October 2026",
    indiaCaveat: "No CDSCO authorization, India launch date, official price, reimbursement decision, procurement action, distribution pathway, or India-specific evidence for Anktiva plus BCG in BCG-unresponsive NMIBC was verified.",
    limitations: "FDA did not base the papillary-only expansion on a new randomized papillary-only efficacy trial. The agency extrapolated from the prior single-arm CIS cohort using overlapping clinical and non-clinical features of CIS and high-grade papillary tumors. The 62% complete-response result applies to the 77-patient CIS-containing cohort, not directly to a papillary-only population, and should not be presented as a papillary-only response estimate. Radical cystectomy remains an important curative option and must not be inappropriately delayed.",
    detailSections: [
      ["Event date / geography", "14 October 2026 FDA approval - United States.", "wide"],
      ["Population / label", "Adults with BCG-unresponsive NMIBC. The revised label includes carcinoma in situ with or without papillary tumors and high-grade papillary-only tumors.", "wide"],
      ["Evidence basis", "FDA relied on available scientific information and extrapolated the prior efficacy demonstration in CIS-containing disease to papillary-only high-grade NMIBC because the aggressive histologies frequently coexist, can be difficult to distinguish pathologically, and share recurrence and progression risk in the BCG-unresponsive setting.", "wide"],
      ["Prior efficacy cohort", "QUILT-3.032 Cohort A was a single-arm multicenter study of 77 patients with BCG-unresponsive high-risk NMIBC containing CIS. Complete response was 62% (95% CI 51-73); among responders, 58% had response duration of at least 12 months and 40% at least 24 months. These estimates are not papillary-only outcomes.", "wide"],
      ["Dose / administration", "Anktiva 400 mcg intravesically with BCG weekly for six induction doses, with a possible second induction course and label-specified maintenance instillations through a maximum of 37 months.", "wide"],
      ["Decision boundary", "The expansion adds a nonsurgical option but does not establish superiority to cystectomy or eliminate the risk of progression. Persistent or recurrent high-grade disease requires reassessment, including cystectomy.", "wide"],
      ["India status", "No CDSCO authorization, official India availability, launch date, price, reimbursement, procurement, or India-specific implementation milestone was verified.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-expanded-indication-nogapendekin-alfa-inbakicept-pmln-bcg-unresponsive-non-muscle",
    sourceLabel: "FDA expanded-indication notice",
    supportingSources: [
      { label: "ImmunityBio approval and safety release", url: "https://ir.immunitybio.com/news-releases/news-release-details/fda-expands-anktivar-approval-bcg-unresponsive-non-muscle" },
      { label: "ClinicalTrials.gov QUILT-3.032 registry", url: "https://clinicaltrials.gov/study/NCT03022825" }
    ]
  },
  {
    id: "optune-pax-japan-pancreatic", short: "Optune Pax", name: "Optune Pax for Locally Advanced Pancreatic Cancer", cancer: "Pancreatic cancer",
    setting: "Adult unresectable locally advanced pancreatic adenocarcinoma with gemcitabine and nab-paclitaxel", company: "Novocure", phase: "Randomized Phase III; Japan MHLW approved",
    impact: "High in locally advanced disease", impactGroup: "high", maturity: 99, impactScore: 88,
    eventDate: "2026-11-13",
    headline: "OS 16.2 vs 14.2 months", headlineNote: "PANOVA-3; pain deterioration HR 0.70 in prespecified secondary analysis",
    benefit: "Japan's Ministry of Health, Labour and Welfare approved the wearable Optune Pax Tumor Treating Fields device with first-line gemcitabine and nab-paclitaxel for adults with unresectable locally advanced pancreatic cancer. PANOVA-3 provides randomized evidence of a modest overall-survival improvement over chemotherapy alone. A peer-reviewed prespecified secondary analysis found stable global health status in both groups and longer deterioration-free survival for global health status and pain with Optune Pax.",
    safety: "The sponsor reported no added systemic toxicity or new safety signal and comparable serious-adverse-event rates between arms. Device-related skin events occurred in 76.3% of Optune Pax recipients; 7.7% had a Grade 3 or higher device-related skin event.",
    cost: "Wearable device plus gemcitabine and nab-paclitaxel; no official Japan reimbursement price or total treatment cost was verified", indiaPrice: "No official India device price, chemotherapy bundle price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    indiaStatus: "not-launched", indiaLabel: "Japan and US approved; India unverified", launch: "Japan MHLW approval announced 1 October 2026",
    indiaCaveat: "No CDSCO medical-device authorization for this pancreatic-cancer indication, India launch date, distributor, official price, reimbursement decision, procurement action, installation or training pathway, or patient-support program was verified.",
    limitations: "The absolute median overall-survival difference was 2.0 months and the upper confidence limit for the hazard ratio was 0.99. Treatment requires sustained use of a wearable array system and produced frequent skin toxicity. The quality-of-life analysis was open label without a sham device, subjective outcomes may be affected by treatment awareness, questionnaire response declined over time, the opioid analysis was post hoc, and many functional and symptom scales were similar between groups. Subsequent-treatment and adherence effects require consideration, and Japan adoption will depend on reimbursement, device support, patient preference, and treatment burden.",
    detailSections: [
      ["Event date / geography", "1 October 2026 approval announced by Novocure for Japan's Ministry of Health, Labour and Welfare.", "wide"],
      ["Population / sample", "PANOVA-3 randomized 571 adults with unresectable locally advanced pancreatic adenocarcinoma: 285 to Optune Pax plus gemcitabine and nab-paclitaxel and 286 to chemotherapy alone.", "wide"],
      ["Comparator", "Wearable Tumor Treating Fields therapy concomitant with gemcitabine and nab-paclitaxel versus gemcitabine and nab-paclitaxel alone.", "wide"],
      ["Primary endpoint", "Overall survival in the intention-to-treat population.", "wide"],
      ["Effect size detail", "Median OS was 16.2 months (95% CI 15.0-18.0) versus 14.2 months (95% CI 12.8-15.4), HR 0.82 (95% CI 0.68-0.99), p=0.039. Device-related skin events occurred in 76.3%, including Grade 3 or higher events in 7.7%.", "wide"],
      ["Patient-reported outcomes", "Among 562 participants with baseline quality-of-life data, global health status remained stable in both groups. Global-health deterioration-free survival was 7.1 versus 5.7 months, HR 0.77 (95% CI 0.61-0.97), p=0.02.", "wide"],
      ["Pain and opioid use", "Pain deterioration-free survival was 10.1 versus 7.4 months, HR 0.70 (95% CI 0.54-0.89), p=0.003; pancreatic-pain deterioration-free survival was 14.7 versus 10.2 months, HR 0.69 (95% CI 0.52-0.90), p=0.006. Time to opioid use was 9.3 versus 6.7 months, HR 0.72 (95% CI 0.55-0.93), p=0.01, in a post hoc modified-intention-to-treat analysis.", "wide"],
      ["Interpretation boundary", "The prespecified secondary analysis supports delayed deterioration rather than an improvement in average global health status. Many functional and symptom domains were similar, the open-label trial used no sham device, questionnaire completion declined with follow-up, and the opioid analysis was post hoc.", "wide"],
      ["Regulatory status", "Approved in Japan for adults with unresectable locally advanced pancreatic cancer with gemcitabine and nab-paclitaxel. The device was approved in the United States in February 2026 and received a CE Mark in June 2026. No CDSCO authorization or India launch was verified.", "wide"],
      ["Delivery and implementation", "Portable alternating-electric-field device used through wearable arrays together with systemic chemotherapy; real-world adoption requires array fitting, skin management, adherence support, device supply, reimbursement, and patient acceptance.", "wide"]
    ],
    source: "https://investor.novocure.com/news-releases/news-release-details/novocures-optune-paxr-receives-approval-japan-treatment",
    sourceLabel: "Novocure Japan approval release",
    supportingSources: [
      { label: "Peer-reviewed PANOVA-3 publication", url: "https://ascopubs.org/doi/10.1200/JCO-25-00746" },
      { label: "PANOVA-3 quality-of-life secondary analysis", url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2856639" },
      { label: "ClinicalTrials.gov PANOVA-3 registry", url: "https://clinicaltrials.gov/study/NCT03377491" },
      { label: "US FDA approval release", url: "https://investor.novocure.com/news-releases/news-release-details/us-fda-approves-novocures-optune-paxr-treatment-locally-advanced" }
    ]
  },
  {
    id: "belzutifan-lenvatinib-ccrcc", short: "Welireg + Lenvima", name: "Belzutifan + Lenvatinib for Advanced Clear-Cell RCC", cancer: "Renal cell carcinoma",
    setting: "Advanced RCC with a clear-cell component after a PD-1 or PD-L1 inhibitor", company: "Merck / MSD + Eisai", phase: "Randomized Phase III; FDA approved",
    impact: "High after prior immunotherapy", impactGroup: "high", maturity: 99, impactScore: 89,
    eventDate: "2026-09-24",
    headline: "PFS 14.6 vs 10.6 months", headlineNote: "HR 0.74 (95% CI 0.61-0.89); OS not statistically significant",
    benefit: "FDA approved the all-oral combination of belzutifan, marketed as Welireg, plus lenvatinib, marketed as Lenvima, for adults with advanced renal cell carcinoma with a clear-cell component after a PD-1 or PD-L1 inhibitor. LITESPARK-011 provides randomized evidence against cabozantinib in the post-immunotherapy setting.",
    safety: "Belzutifan carries a boxed warning for embryo-fetal toxicity and warnings for anemia and hypoxia. Combination warnings include cardiac dysfunction; lenvatinib also requires monitoring for hypertension, arterial thromboembolism, hepatotoxicity, renal impairment, proteinuria, diarrhea, fistula or gastrointestinal perforation, QT prolongation, hypocalcemia, hemorrhage, thyroid dysfunction, impaired wound healing, and osteonecrosis of the jaw. Serious adverse reactions occurred in 54% in the sponsor-reported combination safety population.",
    cost: "Two branded oral targeted therapies; no official combined US course price was reported or verified", indiaPrice: "No official India combination price, reimbursement decision, procurement figure, patient-assistance terms, or India cost-effectiveness result was reported or verified.",
    indiaStatus: "not-launched", indiaLabel: "US approved combination; India indication unverified", launch: "FDA approval 24 September 2026; sponsor announcement 25 September 2026",
    indiaCaveat: "A March 2026 CDSCO oncology SEC record discussed domestic belzutifan 40 mg for VHL-associated tumors, but no CDSCO authorization for belzutifan plus lenvatinib in post-PD-1/PD-L1 advanced clear-cell RCC, official India launch date, combination price, reimbursement decision, or procurement pathway was verified.",
    limitations: "The open-label trial met its PFS endpoint, but final overall survival was not statistically significant. The result does not establish superiority on survival or against every active post-immunotherapy sequence. Patients with hypoxia, active CNS metastases, or recent clinically significant cardiac disease were excluded, limiting generalizability for those groups.",
    detailSections: [
      ["Event date / geography", "24 September 2026 FDA approval - United States. Merck and Eisai issued their official approval release on 25 September 2026.", "wide"],
      ["Population / sample", "747 adults with locally advanced or metastatic clear-cell RCC that progressed on or after a PD-1 or PD-L1 inhibitor, or within six months of completing adjuvant PD-1 therapy.", "wide"],
      ["Comparator", "Belzutifan 120 mg plus lenvatinib 20 mg orally once daily versus cabozantinib 60 mg orally once daily in randomized, open-label LITESPARK-011.", "wide"],
      ["Primary endpoints", "Blinded-independent-central-review progression-free survival and overall survival; objective response rate was an additional efficacy outcome.", "wide"],
      ["Effect size detail", "Median PFS was 14.6 months (95% CI 11.1-16.6) versus 10.6 months (95% CI 9.2-11.1), HR 0.74 (95% CI 0.61-0.89). ORR was 53% (95% CI 47-58) versus 40% (95% CI 35-45). Final median OS was 33.7 versus 28.6 months, HR 0.85 (95% CI 0.70-1.03), and was not statistically significant.", "wide"],
      ["Regulatory status", "FDA approved for advanced clear-cell RCC after a PD-1 or PD-L1 inhibitor. No EMA or CDSCO authorization for this exact combination indication, official India launch, price, reimbursement, or procurement action was verified.", "wide"],
      ["Dose / monitoring", "Belzutifan 120 mg plus lenvatinib 20 mg orally once daily until progression or unacceptable toxicity, with monitoring for anemia, hypoxia, blood pressure, cardiac function, renal and hepatic toxicity, proteinuria, and other label-specified risks.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-belzutifan-combination-lenvatinib-advanced-renal-cell-carcinoma-clear-cell-component",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "Merck and Eisai approval release", url: "https://us.eisai.com/press-releases/us-fda-approves-welireg-belzutifan-plus-lenvima-lenvatinib-for-certain-previously-treated-adult-patients-with-advanced-renal-cell-carcinoma-with-a-clear-cell-component-ccrcc" },
      { label: "Peer-reviewed LITESPARK-011 publication", url: "https://pubmed.ncbi.nlm.nih.gov/42586114/" },
      { label: "ClinicalTrials.gov LITESPARK-011 registry", url: "https://clinicaltrials.gov/study/NCT04586231" }
    ]
  },
  {
    id: "lirafugratinib-lyrfigtu-cholangiocarcinoma", short: "Lyrfigtu", name: "Lirafugratinib for FGFR2-Altered Cholangiocarcinoma", cancer: "Cholangiocarcinoma",
    setting: "Previously treated unresectable, locally advanced, or metastatic cholangiocarcinoma with an FGFR2 fusion or other rearrangement", company: "Elevar Therapeutics / HLB; licensed from Relay Therapeutics", phase: "Phase I/II; FDA approved",
    impact: "High in biomarker-selected disease", impactGroup: "high", maturity: 99, impactScore: 88,
    eventDate: "2026-09-23",
    headline: "ORR 46%", headlineNote: "95% CI 36-55; median DOR 11.8 months",
    benefit: "FDA approved once-daily oral lirafugratinib, marketed as Lyrfigtu, for adults with previously treated unresectable, locally advanced, or metastatic cholangiocarcinoma harboring an FGFR2 fusion or other rearrangement. The approval adds a selective FGFR2 inhibitor after prior chemotherapy or chemoimmunotherapy and reinforces the need for molecular testing in advanced bile-duct cancer.",
    safety: "FDA labeling warns of ocular toxicity, hyperphosphatemia with soft-tissue mineralization, and embryo-fetal toxicity. In the 385-patient safety pool reported by Elevar, retinal pigment epithelial detachment occurred in 31% (Grade 3, 1.8%), dry eye in 38%, corneal toxicity or keratitis in 11%, blurred vision in 18%, and hyperphosphatemia in 21%.",
    cost: "New branded oral targeted therapy; no official US list price was reported or verified", indiaPrice: "No official India price, reimbursement decision, procurement figure, patient-assistance terms, or India cost-effectiveness result was reported or verified.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India unverified", launch: "FDA approval 23 September 2026; sponsor expects US availability in Q4 2026",
    indiaCaveat: "No CDSCO authorization, India availability, official launch date, price, reimbursement, procurement pathway, or India-specific companion-diagnostic action for lirafugratinib was verified. The sponsor's Q4 2026 availability statement applies to the United States only.",
    limitations: "Approval is based on response rate and duration of response from a 116-patient, open-label, single-arm cohort without a concurrent comparator. The approval population was FGFR-inhibitor naive. Comparative progression-free survival, overall survival, quality of life, sequencing after other FGFR inhibitors, resistance management, long-term safety, and non-US access remain unresolved.",
    detailSections: [
      ["Event date / geography", "23 September 2026 FDA approval - United States. The approval became visible on FDA's oncology notification surface after the prior briefing cutoff.", "wide"],
      ["Population / sample", "116 adults in REFOCUS with unresectable or metastatic cholangiocarcinoma, an FGFR2 fusion or other rearrangement, prior chemotherapy or chemoimmunotherapy, and no prior FGFR inhibitor.", "wide"],
      ["Comparator", "No concurrent comparator; multicenter, open-label, single-arm Phase I/II evidence.", "wide"],
      ["Primary efficacy outcomes", "Independent-review-committee objective response rate and duration of response under RECIST v1.1.", "wide"],
      ["Effect size detail", "Confirmed ORR was 46% (95% CI 36-55) and median DOR was 11.8 months (95% CI 7.5-13.0). Elevar additionally reported median PFS of 11.3 months (95% CI 9.2-14.8), which was not the FDA notice's major efficacy endpoint.", "wide"],
      ["Dose / monitoring", "Lirafugratinib 70 mg orally once daily until progression or unacceptable toxicity. Label-linked monitoring includes baseline and serial ophthalmologic examination and serum phosphate monitoring.", "wide"],
      ["Regulatory status", "FDA approved with priority review, breakthrough therapy, orphan drug, Real-Time Oncology Review, and Assessment Aid designations or pathways. Elevar has submitted an EMA marketing-authorisation application, but no European Commission or CDSCO authorization was verified.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-lirafugratinib-previously-treated-unresectable-locally-advanced-or-metastatic",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "Elevar approval and safety release", url: "https://elevartx.com/2026/09/23/elevar-fda-approval-lyrfigtu-2/" },
      { label: "ClinicalTrials.gov REFOCUS registry", url: "https://clinicaltrials.gov/study/NCT04526106" }
    ]
  },
  {
    id: "imlunestrant-abemaciclib-esr1", short: "Inluriyo + Verzenio", name: "Imlunestrant + Abemaciclib for ESR1-Mutated Breast Cancer", cancer: "Breast cancer",
    setting: "ER-positive, HER2-negative, ESR1-mutated locally advanced or metastatic breast cancer after at least one line of endocrine therapy", company: "Eli Lilly and Company", phase: "Phase III; FDA approved",
    impact: "High in biomarker-selected disease", impactGroup: "high", maturity: 99, impactScore: 90,
    eventDate: "2026-09-18",
    headline: "PFS 11.1 vs 5.5 months", headlineNote: "Exploratory ESR1-mutated subgroup; HR 0.53 (95% CI 0.35-0.80)",
    benefit: "FDA granted full approval to the all-oral imlunestrant plus abemaciclib combination for ESR1-mutated ER-positive, HER2-negative advanced or metastatic breast cancer after endocrine therapy. FDA also approved Guardant360 CDx as the companion diagnostic for this combination.",
    safety: "Imlunestrant labeling warns of embryo-fetal toxicity. Abemaciclib labeling includes diarrhea, neutropenia, interstitial lung disease or pneumonitis, hepatotoxicity, venous thromboembolism, and embryo-fetal toxicity. Lilly reports serious adverse reactions in 21% and fatal adverse reactions in 3.8% of combination-treated patients at 29 months; attribution and event-level context require the full label.",
    cost: "Branded oral endocrine and CDK4/6 combination; official US list price not verified in this pass", indiaPrice: "No official India price for imlunestrant, combination price, reimbursement decision, procurement figure, patient-assistance terms, or cost-effectiveness result was reported or verified.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India unverified", launch: "FDA full approval 18 September 2026",
    indiaCaveat: "No CDSCO authorization for imlunestrant or this combination, official India launch date, price, reimbursement, procurement pathway, or locally authorized ESR1 companion-diagnostic pathway was verified.",
    limitations: "The FDA-approved biomarker subgroup analysis included 159 patients and was exploratory. The comparison was imlunestrant plus abemaciclib versus imlunestrant alone, not versus fulvestrant plus a CDK4/6 inhibitor or chemotherapy. Overall-survival data were immature with 35% of deaths at interim analysis, and cross-trial comparisons with other oral SERDs are inappropriate.",
    detailSections: [
      ["Event date / geography", "18 September 2026 FDA full approval - United States.", "wide"],
      ["Population / sample", "EMBER-3 enrolled 874 adults with ER-positive, HER2-negative locally advanced or metastatic breast cancer previously treated with an aromatase inhibitor alone or with a CDK4/6 inhibitor. The approval-relevant exploratory ESR1-mutated combination subgroup included 159 patients.", "wide"],
      ["Comparator", "Imlunestrant plus abemaciclib versus imlunestrant monotherapy within a randomized, open-label, active-controlled Phase III trial.", "wide"],
      ["Endpoints", "Investigator-assessed progression-free survival under RECIST v1.1; additional outcomes included overall survival and objective response rate.", "wide"],
      ["Effect size detail", "In the ESR1-mutated subgroup, median PFS was 11.1 months (95% CI 7.4-13.7) with the combination and 5.5 months (95% CI 3.8-7.2) with imlunestrant alone; HR 0.53 (95% CI 0.35-0.80). ORR was 35% (95% CI 22-48) versus 15% (95% CI 7-23). OS remained immature.", "wide"],
      ["Dose / administration", "Imlunestrant 400 mg orally once daily on an empty stomach plus abemaciclib 150 mg orally twice daily until progression or unacceptable toxicity.", "wide"],
      ["Regulatory status", "FDA full approval with Guardant360 CDx authorized as the companion diagnostic. No EMA authorization, CDSCO authorization, official India price, reimbursement, procurement action, or India launch was verified in this pass.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-imlunestrant-combination-abemaciclib-er-positive-her2-negative-esr1-mutated-advanced-or",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "Lilly approval release", url: "https://investor.lilly.com/news-releases/news-release-details/us-fda-approves-inluriyo-imlunestrant-combination-verzenio" },
      { label: "ClinicalTrials.gov EMBER-3 registry", url: "https://clinicaltrials.gov/study/NCT04975308" }
    ]
  },
  {
    id: "neocarhp", short: "neoCARHP", name: "Carboplatin De-escalation", cancer: "Breast cancer",
    setting: "Early HER2-positive", company: "Roche + generic manufacturers", phase: "Phase III",
    impact: "High, pending survival", impactGroup: "high", maturity: 95, impactScore: 84,
    headline: "64.1% vs 65.9% pCR", headlineNote: "Noninferior response with lower severe hematologic toxicity",
    benefit: "Similar pathologic complete response while omitting carboplatin. Approximately 10 fewer grade 3-4 neutropenia events and 9 fewer severe leukopenia events per 100 patients.",
    safety: "Lower neutropenia, leukopenia, thrombocytopenia, anemia, nausea and treatment interruption. Long-term event-free and overall survival remain immature.",
    cost: "Cost-saving strategy", indiaPrice: "Components available: carboplatin ₹1,900-₹2,800; trastuzumab biosimilars ₹17,700-₹57,500; Perjeta ₹2.52-₹2.62 lakh per vial.",
    indiaStatus: "available", indiaLabel: "Available", launch: "No new product launch needed",
    indiaCaveat: "Treatment approach still requires guideline and clinician adoption.",
    limitations: "pCR is a surrogate. Survival follow-up and high-risk subgroup selection are still required.",
    source: "https://ascopubs.org/doi/10.1200/JCO-25-02176"
  },
  {
    id: "sevabertinib-hyrnuo-first-line", short: "Hyrnuo", name: "Sevabertinib for First-Line HER2-Mutant NSCLC", cancer: "Lung cancer",
    setting: "Previously untreated locally advanced or metastatic non-squamous NSCLC with HER2/ERBB2 TKD activating mutations", company: "Bayer Healthcare Pharmaceuticals", phase: "Phase I/II; FDA accelerated approval",
    impact: "High in biomarker-selected disease", impactGroup: "high", maturity: 99, impactScore: 89,
    eventDate: "2026-09-09",
    headline: "ORR 75%", headlineNote: "95% CI 64-85 in 69 treatment-naive patients",
    benefit: "FDA expanded Hyrnuo's accelerated approval to adults with previously untreated locally advanced or metastatic non-squamous NSCLC harboring HER2/ERBB2 tyrosine-kinase-domain activating mutations detected by an FDA-authorized test, creating an oral first-line targeted option for this uncommon molecular subgroup.",
    safety: "FDA labeling highlights diarrhea, hepatotoxicity, interstitial lung disease or pneumonitis, left ventricular dysfunction, ocular toxicity, pancreatic enzyme elevation, and embryo-fetal toxicity. The FDA notice did not provide grade-specific event rates for the 69-patient approval population.",
    cost: "Branded oral targeted therapy; official US list price not verified in this pass", indiaPrice: "No official India price, CDSCO authorization for this indication, reimbursement decision, procurement figure, patient-assistance terms, or India launch date was verified.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India unverified", launch: "FDA first-line indication expansion 9 September 2026",
    indiaCaveat: "No verified CDSCO authorization, India availability, local companion-diagnostic pathway, official launch date, price, reimbursement, or procurement milestone was identified.",
    limitations: "Accelerated approval is based on response rate and duration of response from a small, open-label, single-arm Phase I/II cohort. Comparative progression-free survival, overall survival, quality of life, resistance sequencing, confirmatory clinical benefit, long-term safety, and non-US first-line access remain unresolved.",
    detailSections: [
      ["Event date / geography", "9 September 2026 FDA accelerated-approval expansion - United States; review conducted under Project Orbis.", "wide"],
      ["Population / sample", "69 adults with previously untreated locally advanced or metastatic non-squamous NSCLC and HER2/ERBB2 TKD activating mutations in the ongoing multicenter SOHO-01 trial (NCT05099172).", "wide"],
      ["Comparator", "No concurrent comparator; open-label, single-arm, multicohort Phase I/II evidence.", "wide"],
      ["Primary efficacy outcomes", "Blinded independent central review-confirmed objective response rate and duration of response under RECIST v1.1.", "wide"],
      ["Effect size detail", "Confirmed ORR was 75% (95% CI 64-85). Among responding patients, 73% had a response lasting at least six months and 38% had a response lasting at least 12 months.", "wide"],
      ["Dose / administration", "Sevabertinib 20 mg orally twice daily with food until disease progression or unacceptable toxicity.", "wide"],
      ["Regulatory status", "FDA accelerated approval expanded the prior post-systemic-therapy indication into the first-line setting. Continued approval may depend on verification and description of clinical benefit in a confirmatory trial. No FDA traditional approval, EMA first-line authorization, CDSCO authorization, official India launch, or India price was verified.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-grants-accelerated-approval-sevabertinib-locally-advanced-or-metastatic-non-squamous-non-small",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "Bayer approval release", url: "https://www.bayer.com/media/en-us/us-fda-grants-accelerated-approval-to-bayers-targeted-therapy-sevabertinib-as-a-first-line-treatment-option-for-adults-with-her2-mutant-non-small-cell-lung-cancer/" },
      { label: "ASCO 2026 SOHO-01 update", url: "https://ascopubs.org/doi/10.1200/JCO.2026.44.16_suppl.8622" },
      { label: "ClinicalTrials.gov SOHO-01 registry", url: "https://clinicaltrials.gov/study/NCT05099172" }
    ]
  },
  {
    id: "anbenitamab-hb1801", short: "Anbenitamab + HB1801", name: "Anbenitamab + HB1801 Neoadjuvant Strategy", cancer: "Breast cancer",
    setting: "Stage II-III ERBB2-positive neoadjuvant therapy", company: "Alphamab Oncology + CSPC/JMT-Bio investigators", phase: "Phase III; peer-reviewed",
    impact: "High, pending survival", impactGroup: "high", maturity: 92, impactScore: 86,
    eventDate: "2026-09-03",
    headline: "tpCR 62.4% vs 51.2%", headlineNote: "Absolute difference 11.4 percentage points",
    benefit: "A JAMA Oncology randomized Phase III trial reported higher blinded-review total pathological complete response with neoadjuvant anbenitamab plus HB1801, with or without carboplatin, versus trastuzumab, pertuzumab and docetaxel, with or without carboplatin, in stage II-III ERBB2-positive breast cancer.",
    safety: "Grade 3 or 4 treatment-related adverse events occurred in 29.3% versus 28.3%, and no treatment-related deaths were reported. Nonhematologic events including rash, diarrhea, nausea, peripheral edema and peripheral sensory neuropathy were more frequent with the investigational regimen.",
    cost: "Investigational biologic plus albumin-bound docetaxel strategy; official price not applicable yet", indiaPrice: "No official US approval, China approval, India price, CDSCO authorization, reimbursement, procurement figure, or India launch date for anbenitamab plus HB1801 in this setting was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "Investigational; India unverified", launch: "Peer-reviewed online publication 3 September 2026; no regulatory approval verified",
    indiaCaveat: "No CDSCO authorization, India availability, official launch date, price, reimbursement decision, procurement pathway, or India-specific guideline adoption was identified.",
    limitations: "The trial was conducted in China, was open-label, used pathological complete response as the primary endpoint, and had median follow-up under eight months. Event-free survival, invasive disease-free survival, overall survival, long-term cardiac safety, regulatory status, and implementation cost remain unverified.",
    detailSections: [
      ["Event date / geography", "3 September 2026 JAMA Oncology online publication - China multicenter trial", "wide"],
      ["Population / sample", "521 patients with stage II or III ERBB2-positive breast cancer enrolled from 61 hospitals in China between 19 December 2024 and 29 August 2025; median age 52 years, 55.9% hormone receptor-positive disease, and 34.4% locally advanced disease.", "wide"],
      ["Comparator", "Six cycles of neoadjuvant anbenitamab plus HB1801, with or without carboplatin, versus trastuzumab, pertuzumab and docetaxel, with or without carboplatin. Surgery was scheduled within four weeks after neoadjuvant therapy.", "wide"],
      ["Primary endpoint", "Blinded independent review committee-assessed total pathological complete response, defined as ypT0/is ypN0.", "wide"],
      ["Effect size detail", "tpCR occurred in 164 of 263 patients (62.4%; 95% CI 56.2-68.2) versus 132 of 258 patients (51.2%; 95% CI 44.9-57.4), absolute difference 11.4 percentage points (95% CI 3.2-19.6), one-sided p=0.004.", "wide"],
      ["Regulatory status", "Peer-reviewed randomized evidence only. No FDA, EMA, CDSCO, China NMPA approval, official filing, official price, or India launch was verified in this pass.", "wide"]
    ],
    source: "https://jamanetwork.com/journals/jamaoncology/fullarticle/2853843",
    sourceLabel: "JAMA Oncology publication",
    supportingSources: [
      { label: "ASCO 2026 abstract LBA660", url: "https://ascopubs.org/doi/10.1200/JCO.2026.44.17_suppl.LBA660" },
      { label: "ClinicalTrials.gov registry", url: "https://clinicaltrials.gov/study/NCT06747338" },
      { label: "Alphamab ASCO results release", url: "https://www.alphamabonc.com/en/html/news/2808.html" }
    ]
  },
  {
    id: "tucatinib", short: "Tucatinib", name: "Tucatinib + HER2 Maintenance", cancer: "Breast cancer",
    setting: "Unresectable locally advanced or metastatic HER2-positive disease after induction therapy", company: "Pfizer / Seagen; Indian generics", phase: "Randomized Phase III; FDA approved",
    impact: "High", impactGroup: "high", maturity: 99, impactScore: 93,
    eventDate: "2026-10-07",
    headline: "+8.6 months median PFS", headlineNote: "24.9 vs 16.3 months; HR 0.64",
    benefit: "FDA approved tucatinib with trastuzumab and pertuzumab as maintenance after four to eight induction cycles of trastuzumab, pertuzumab and a taxane in adults without progression. HER2CLIMB-05 reduced the risk of progression or death by 36% versus placebo plus trastuzumab and pertuzumab; overall survival remains immature.",
    safety: "The US label carries a boxed warning for severe hepatotoxicity. In the sponsor safety summary, diarrhea occurred in 73% and grade 3 diarrhea in 6%; serious adverse reactions occurred in 17%, permanent discontinuation in 14%, and one fatal drug-induced liver injury occurred after rechallenge. The label also warns about embryo-fetal toxicity and increased serum creatinine without renal impairment.",
    cost: "High added continuous cost", indiaPrice: "₹6,000 retail or ₹7,678-₹8,190 MRP per 10 × 150 mg tablets; about ₹72,000-₹98,000 per 30 days at 300 mg twice daily.",
    indiaStatus: "available", indiaLabel: "Product marketed; maintenance label unverified", launch: "FDA maintenance approval 7 October 2026",
    indiaCaveat: "Indian approval is for previously treated disease with trastuzumab and capecitabine, not the HER2CLIMB-05 maintenance regimen. No CDSCO authorization, official India launch date, reimbursement decision, or procurement pathway for this new regimen was verified.",
    limitations: "Overall survival is immature; the trial selected patients without progression after induction; severe hepatotoxicity requires active monitoring; and the result does not establish superiority over maintenance regimens that were not tested directly. Long-term value depends on CNS-event avoidance, treatment duration, toxicity management, and net pricing.",
    detailSections: [
      ["Event date / geography", "7 October 2026 FDA approval - United States", "wide"],
      ["Population / sample", "654 adults with unresectable locally advanced or metastatic HER2-positive breast cancer without progression after four to eight induction cycles of trastuzumab, pertuzumab and a taxane in HER2CLIMB-05 (NCT05132582).", "wide"],
      ["Comparator", "Tucatinib 300 mg orally twice daily or placebo, each with trastuzumab and pertuzumab; patients with hormone-receptor-positive disease could continue endocrine therapy.", "wide"],
      ["Primary endpoint / effect", "Investigator-assessed median PFS was 24.9 months (95% CI 21.3-not reached) versus 16.3 months (95% CI 12.6-18.7), HR 0.64 (95% CI 0.51-0.80), p<0.0001. Overall survival was immature.", "wide"],
      ["Safety", "Diarrhea occurred in 73% and grade 3 diarrhea in 6%. Serious adverse reactions occurred in 17%; hepatotoxicity was serious in 3.9%. The sponsor reported five confirmed Hy's Law cases after rechallenge, including one fatal drug-induced liver injury. Hepatotoxicity led to dose reduction in 15% and discontinuation in 8%.", "wide"],
      ["Regulatory status", "FDA approved on 7 October 2026. The recommended tucatinib dose is 300 mg orally twice daily until disease progression or unacceptable toxicity.", "wide"],
      ["India access", "Tucatinib products are marketed in India for a previously treated HER2-positive indication, but CDSCO authorization and official launch or reimbursement terms for this maintenance regimen were not verified.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-tucatinib-trastuzumab-and-pertuzumab-maintenance-treatment-her2-positive-breast-cancer",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "Pfizer approval release", url: "https://www.pfizer.com/news/press-release/press-release-detail/pfizers-tukysa-regimen-receives-fda-approval-front-line" },
      { label: "JCO HER2CLIMB-05 publication", url: "https://ascopubs.org/doi/10.1200/JCO-25-02600" },
      { label: "ClinicalTrials.gov HER2CLIMB-05 registry", url: "https://clinicaltrials.gov/study/NCT05132582" }
    ]
  },
  {
    id: "pirtobrutinib-firstline-cll", short: "Jaypirca", name: "Pirtobrutinib for Previously Untreated CLL/SLL", cancer: "Hematologic malignancies",
    setting: "Previously untreated CLL or SLL without a known 17p deletion", company: "Eli Lilly and Company", phase: "Randomized Phase III; FDA approved",
    impact: "High in the labeled population", impactGroup: "high", maturity: 99, impactScore: 90,
    eventDate: "2026-10-02",
    headline: "PFS HR 0.20", headlineNote: "Median not estimable vs 33.5 months",
    benefit: "FDA expanded Jaypirca to previously untreated CLL or SLL without a known 17p deletion after BRUIN CLL-313 showed a large PFS advantage over bendamustine plus rituximab. This establishes a first-line non-covalent BTK inhibitor option, but it does not establish superiority over modern covalent BTK inhibitors or venetoclax-based regimens.",
    safety: "Common non-laboratory adverse reactions included upper respiratory tract infection (27%), rash (22%), and COVID-19 (21%). Grade 3 or 4 decreased neutrophils was the most common severe laboratory abnormality, and serious adverse reactions occurred in 28%. Label warnings include infections, hemorrhage, cytopenias, cardiac arrhythmias, second primary malignancies, hepatotoxicity, and embryo-fetal toxicity.",
    cost: "Continuous branded oral therapy; official price not reported in the FDA approval notice", indiaPrice: "No official India price, CDSCO authorization for this first-line indication, reimbursement decision, procurement pathway, or announced India launch date was verified.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India first-line label unverified", launch: "FDA first-line approval 2 October 2026",
    indiaCaveat: "No CDSCO authorization, official India availability, India launch date, price, reimbursement decision, or procurement pathway for this first-line CLL/SLL indication was verified.",
    limitations: "BRUIN CLL-313 was open-label, excluded known 17p deletion, used bendamustine plus rituximab rather than a modern targeted regimen as the comparator, and has immature overall survival. The evidence does not establish superiority over covalent BTK inhibitors, venetoclax combinations, or time-limited approaches.",
    detailSections: [
      ["Event date / geography", "2 October 2026 FDA approval - United States; identified and reconciled during the 8 October catch-up review", "wide"],
      ["Population / sample", "282 patients with previously untreated CLL or SLL and no known 17p deletion in BRUIN CLL-313 (NCT05023980); 141 were assigned to each group.", "wide"],
      ["Comparator", "Pirtobrutinib 200 mg orally once daily versus bendamustine plus rituximab in a randomized, open-label, active-controlled trial.", "wide"],
      ["Primary endpoint / effect", "Independent-review PFS at 28 months' median follow-up: median not estimable (95% CI not estimable-not estimable) versus 33.5 months (95% CI 32.7-not estimable), HR 0.20 (95% CI 0.11-0.37), p<0.0001.", "wide"],
      ["Overall survival", "OS was immature and median OS was not reached in either group. Thirteen deaths occurred: 3 of 141 (2.1%) with pirtobrutinib and 10 of 141 (7.1%) with bendamustine plus rituximab.", "wide"],
      ["Safety", "Upper respiratory tract infection occurred in 27%, rash in 22%, and COVID-19 in 21%. Serious adverse reactions occurred in 28%. Label warnings include infections, hemorrhage, cytopenias, cardiac arrhythmias, second primary malignancies, hepatotoxicity, and embryo-fetal toxicity.", "wide"],
      ["Regulatory status", "FDA approved on 2 October 2026 with orphan drug designation. Recommended dose is 200 mg orally once daily until disease progression or unacceptable toxicity.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-pirtobrutinib-previously-untreated-chronic-lymphocytic-leukemia-or-small-lymphocytic",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "Lilly approval release", url: "https://investor.lilly.com/news-releases/news-release-details/lillys-jaypirca-pirtobrutinib-first-and-only-approved-non-1" },
      { label: "ClinicalTrials.gov BRUIN CLL-313 registry", url: "https://clinicaltrials.gov/study/NCT05023980" }
    ]
  },
  {
    id: "palbociclib", short: "Palbociclib", name: "Palbociclib HER2 Maintenance", cancer: "Breast cancer",
    setting: "Metastatic HR-positive / HER2-positive", company: "Pfizer; trastuzumab/pertuzumab manufacturers", phase: "Phase III",
    impact: "High", impactGroup: "high", maturity: 98, impactScore: 83,
    headline: "PFS HR 0.76", headlineNote: "PATINA maintenance approval after induction therapy",
    benefit: "Adds CDK4/6 inhibition to trastuzumab-based endocrine maintenance after induction therapy, delaying progression versus maintenance without palbociclib in HR-positive, HER2-positive advanced disease.",
    safety: "FDA highlights neutropenia and interstitial lung disease/pneumonitis warnings for palbociclib. Overall survival was not mature at the approval analysis, and median PFS could not be adequately described because of censoring.",
    cost: "High ongoing oral targeted-therapy cost", indiaPrice: "No verified official India MRP update was captured in this pass.",
    indiaStatus: "available", indiaLabel: "Product marketed", launch: "US HR-positive/HER2-positive maintenance indication added 24 June 2026",
    indiaCaveat: "Palbociclib is already marketed in India, but CDSCO approval for this HER2-positive maintenance regimen was not verified.",
    limitations: "Investigator-assessed PFS improved, but OS is immature and the FDA review notes censoring limits simple median-PFS interpretation.",
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-palbociclib-trastuzumab-or-without-pertuzumab-and-endocrine-therapy-maintenance",
    sourceLabel: "FDA approval notice"
  },
  {
    id: "daraxonrasib-rasonque", short: "Rasonque", name: "Daraxonrasib for Metastatic PDAC", cancer: "Pancreatic cancer",
    setting: "Metastatic pancreatic adenocarcinoma after prior systemic therapy or not eligible for multiagent therapy", company: "Revolution Medicines", phase: "Phase III; FDA approved",
    impact: "Very high in refractory PDAC", impactGroup: "high", maturity: 99, impactScore: 95,
    eventDate: "2026-08-26",
    headline: "OS HR 0.40", headlineNote: "13.2 vs 6.7 months in RASolute 302",
    benefit: "FDA approved once-daily oral daraxonrasib, marketed as Rasonque, for adults with metastatic pancreatic adenocarcinoma who have received at least one prior systemic therapy or who are not candidates for multiagent systemic therapy. The label creates the first FDA-approved broad RAS-targeted option in this high-mortality setting and does not require a companion diagnostic.",
    safety: "The prescribing information includes warnings and precautions for dermatologic and soft tissue toxicity, stomatitis and oral disorders, diarrhea, gastrointestinal perforation, interstitial lung disease or pneumonitis, and embryo-fetal toxicity. Revolution Medicines reported serious adverse reactions in 30% of treated patients, permanent discontinuation in 2.9%, and common adverse reactions including rash, diarrhea, stomatitis, nausea, fatigue, vomiting, abdominal pain, edema, decreased appetite, and hemorrhage.",
    cost: "New branded oral targeted therapy; official price not verified from a primary source in this pass", indiaPrice: "No official US list price, India price, CDSCO approval, reimbursement, procurement figure, or India launch date for Rasonque was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India unverified", launch: "FDA approval 26 August 2026",
    indiaCaveat: "No verified CDSCO authorization, India availability, official launch date, price, reimbursement decision, or procurement pathway for daraxonrasib was identified. India relevance is currently indirect until a local regulatory or access action is official.",
    limitations: "RASolute 302 was open-label and compared daraxonrasib with physician's choice chemotherapy after one prior systemic line; longer follow-up, sequencing data, resistance-management evidence, broader first-line data, non-US regulatory decisions, and real-world toxicity/access experience remain needed.",
    detailSections: [
      ["Event date / geography", "26 August 2026 FDA approval - United States; FDA collaborated with Health Canada through Project Orbis, with EMA and Japan PMDA as official observers.", "wide"],
      ["Population / sample", "500 adults with metastatic pancreatic adenocarcinoma and disease progression after one prior systemic therapy in RASolute 302 (NCT06625320); the approved indication also includes adults not candidates for multiagent systemic therapy.", "wide"],
      ["Comparator", "Daraxonrasib 300 mg orally once daily versus physician's choice standard-of-care chemotherapy in a randomized, open-label, multicenter trial.", "wide"],
      ["Primary endpoints", "Overall survival and blinded independent central review progression-free survival in patients with a RAS G12 mutation and in the overall population; objective response rate was an additional outcome measure.", "wide"],
      ["Effect size detail", "In the overall population, median OS was 13.2 months (95% CI 10.0-not estimable) versus 6.7 months (95% CI 5.8-8.0), HR 0.40 (95% CI 0.30-0.53), p<0.0001. Median PFS was 7.2 versus 3.6 months, HR 0.49 (95% CI 0.38-0.64), p<0.0001. ORR was 30% (95% CI 25-36) versus 11% (95% CI 7-15), p<0.0001.", "wide"],
      ["Regulatory status", "FDA approved on 26 August 2026 with priority review, breakthrough therapy designation, orphan drug designation, Real-Time Oncology Review, Assessment Aid, Project Orbis, and the FDA Commissioner's National Priority Review Voucher pilot program. Outside the United States, Revolution Medicines states daraxonrasib is investigational and not approved by any regulatory authority.", "wide"],
      ["Dose / administration", "Recommended dose is daraxonrasib 300 mg orally once daily until disease progression or unacceptable toxicity.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-daraxonrasib-metastatic-pancreatic-adenocarcinoma",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "FDA press announcement", url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-class-targeted-therapy-metastatic-pancreatic-cancer" },
      { label: "Revolution Medicines approval release", url: "https://ir.revmed.com/news-releases/news-release-details/us-fda-approves-revolution-medicines-rasonquetm-daraxonrasib" },
      { label: "NEJM RASolute 302 publication", url: "https://doi.org/10.1056/NEJMoa2605555" },
      { label: "ClinicalTrials.gov RASolute 302 registry", url: "https://clinicaltrials.gov/study/NCT06625320" }
    ]
  },
  {
    id: "ivonescimab-harmoni", short: "Ivonescimab", name: "Ivonescimab + Chemotherapy After EGFR TKI", cancer: "Lung cancer",
    setting: "Advanced EGFR-mutated nonsquamous NSCLC after EGFR TKI", company: "Summit Therapeutics / Akeso", phase: "Phase III; peer-reviewed; FDA BLA under review",
    impact: "High, pending US review", impactGroup: "high", maturity: 94, impactScore: 88,
    eventDate: "2026-09-04",
    headline: "PFS HR 0.52", headlineNote: "Lancet Oncology HARMONi publication",
    benefit: "A Lancet Oncology randomized Phase III publication reported that ivonescimab, a bispecific antibody targeting PD-1 and VEGF, plus platinum-doublet chemotherapy improved progression-free survival versus placebo plus chemotherapy in patients with EGFR-mutated advanced nonsquamous non-small cell lung cancer after progression on a third-generation EGFR TKI.",
    safety: "The publication abstract reports grade 3 or worse treatment-related adverse events in 61% with ivonescimab plus chemotherapy versus 49% with placebo plus chemotherapy. Serious treatment-related adverse events occurred in 34% versus 19%, and treatment-related deaths occurred in 2% versus less than 1%.",
    cost: "Investigational biologic plus chemotherapy; official US and India prices not applicable yet", indiaPrice: "No FDA approval, CDSCO authorization, India launch date, official India price, reimbursement decision, procurement pathway, or patient-assistance program for ivonescimab in this setting was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "BLA under review; India unverified", launch: "Lancet Oncology publication visible 4 September 2026; US BLA priority review PDUFA target reported for 14 November 2026",
    indiaCaveat: "India relevance is currently indirect. No India-specific regulatory, price, procurement, or launch milestone was verified.",
    limitations: "Overall survival was immature in the publication abstract, quality-of-life and detailed regional subgroup interpretation require full-text review, and the trial should not be used to infer superiority over untested post-osimertinib regimens. The US filing is under review; approval, label scope, price, and access terms are not established.",
    detailSections: [
      ["Event date / geography", "4 September 2026 MD Anderson publication notice and Lancet Oncology visibility; international randomized trial", "wide"],
      ["Population / sample", "438 patients with EGFR-mutated advanced nonsquamous NSCLC whose disease had progressed after a third-generation EGFR tyrosine kinase inhibitor.", "wide"],
      ["Comparator", "Ivonescimab plus chemotherapy versus placebo plus chemotherapy.", "wide"],
      ["Primary endpoint", "Blinded independent central review-assessed progression-free survival.", "wide"],
      ["Effect size detail", "Median PFS was 6.8 months (95% CI 5.6-7.9) versus 4.4 months (95% CI 4.2-5.6), HR 0.52 (95% CI 0.40-0.66), p<0.0001. Investigator-assessed PFS was 7.1 versus 4.8 months, HR 0.46 (95% CI 0.36-0.59), p<0.0001. At interim analysis, median OS was not reached versus 14.1 months, HR 0.80 (95% CI 0.59-1.08), p=0.072.", "wide"],
      ["Regulatory status", "Summit reported FDA acceptance and priority review of the ivonescimab BLA for this setting, with a 14 November 2026 PDUFA goal date. No FDA approval, EMA authorization, CDSCO authorization, official price, or India launch was verified.", "wide"]
    ],
    source: "https://pubmed.ncbi.nlm.nih.gov/42636833/",
    sourceLabel: "Lancet Oncology / PubMed abstract",
    supportingSources: [
      { label: "MD Anderson publication notice", url: "https://www.mdanderson.org/newsroom/research-newsroom/targeted-antibody-improves-outcomes-for-patients-with-advanced-l.h00-159858501.html" },
      { label: "ClinicalTrials.gov HARMONi registry", url: "https://clinicaltrials.gov/study/NCT05184712" },
      { label: "Summit FDA priority-review release", url: "https://www.smmttx.com/news/summit-therapeutics-announces-fda-acceptance-of-biologics-license-application-with-priority-review-for-ivonescimab-in-combination-with-chemotherapy-for-the-treatment-of-patients-with-egfr-mutated-locally-advanced-or-metastatic-non-squamous-non-small-cell-lung-cancer-who-have-progressed-after-egfr-tki-treatment" }
    ]
  },
  {
    id: "zanidatamab-tislelizumab-gea", short: "Ziihera +/- Tevimbra", name: "Zanidatamab Regimens in HER2+ GEA", cancer: "Gastric, GEJ, and esophageal adenocarcinoma",
    setting: "First-line unresectable locally advanced or metastatic HER2-positive disease", company: "Jazz Pharmaceuticals + BeOne Medicines; Zymeworks partner asset", phase: "Phase III; FDA approved",
    impact: "High first-line upper-GI approval", impactGroup: "high", maturity: 99, impactScore: 90,
    eventDate: "2026-08-25",
    headline: "OS HR 0.72", headlineNote: "26.4 vs 19.2 months with Ziihera/Tevimbra/chemo",
    benefit: "FDA approved two zanidatamab-hrii-containing first-line regimens for adults with HER2-positive unresectable locally advanced or metastatic gastric, gastroesophageal junction, or esophageal adenocarcinoma: zanidatamab with fluoropyrimidine/platinum chemotherapy and tislelizumab for IHC 3+ or IHC 2+/ISH+ tumors, and zanidatamab with chemotherapy for IHC 3+ tumors.",
    safety: "Zanidatamab prescribing information includes a boxed warning for diarrhea and embryo-fetal toxicity, plus warnings for left ventricular dysfunction and infusion-related reactions. Tislelizumab labeling includes warnings for immune-mediated adverse reactions, infusion reactions, allogeneic transplant complications, and embryo-fetal toxicity.",
    cost: "New biologic combination layered onto chemotherapy and, for the broader HER2-positive group, PD-1 therapy; official price not verified", indiaPrice: "No official US list price, India price, CDSCO approval, reimbursement, procurement figure, or India launch date for these first-line Ziihera-containing GEA regimens was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India unverified", launch: "FDA approval 25 August 2026",
    indiaCaveat: "No verified CDSCO authorization, India availability, official launch date, price, reimbursement decision, or procurement pathway for zanidatamab-containing first-line HER2-positive GEA regimens was identified.",
    limitations: "The pivotal trial was open-label. The zanidatamab-plus-chemotherapy arm had statistically significant PFS, but OS was not statistically significant at the interim analysis, and FDA noted exploratory evidence that Arm B's effect was primarily attributed to IHC 3+ tumors. Cross-trial comparison with other HER2/PD-1 strategies should be avoided.",
    detailSections: [
      ["Event date / geography", "25 August 2026 FDA approval - United States; FDA collaborated with Health Canada and the UK MHRA through Project Orbis, with other agency reviews ongoing.", "wide"],
      ["Population / sample", "Adults with unresectable locally advanced or metastatic HER2-positive gastroesophageal adenocarcinoma, including gastric, gastroesophageal junction, and esophageal adenocarcinoma, in HERIZON-GEA-01 (NCT05152147).", "wide"],
      ["Comparator", "Three-arm randomized, open-label active-comparator trial: trastuzumab plus CAPOX or FP chemotherapy; zanidatamab plus CAPOX or FP; or zanidatamab plus tislelizumab plus CAPOX or FP.", "wide"],
      ["Primary endpoints", "Dual major efficacy outcomes were blinded independent central review progression-free survival by RECIST v1.1 and overall survival.", "wide"],
      ["Effect size detail", "For zanidatamab plus tislelizumab plus chemotherapy versus trastuzumab plus chemotherapy in IHC 3+ or IHC 2+/ISH+ tumors, median OS was 26.4 months (95% CI 21.5-30.3) versus 19.2 months (95% CI 16.8-21.8), HR 0.72 (95% CI 0.57-0.90), p=0.0043; median PFS was 12.4 versus 8.1 months, HR 0.63 (95% CI 0.51-0.78), p<0.0001. For zanidatamab plus chemotherapy in IHC 3+ tumors, median PFS was 14.2 versus 7.6 months, HR 0.55 (95% CI 0.43-0.69).", "wide"],
      ["Companion diagnostics", "FDA also approved Ventana/Roche PATHWAY anti-HER-2/neu (4B5) and VENTANA HER2 Dual ISH DNA Probe Cocktail companion diagnostic devices for identifying eligible HER2-positive gastric, GEJ, and esophageal adenocarcinoma patients.", "wide"],
      ["Regulatory status", "FDA approved on 25 August 2026 with priority review, Real-Time Oncology Review, Assessment Aid, Project Orbis, and Fast Track, breakthrough therapy, and orphan drug designations for zanidatamab-hrii.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-zanidatamab-hrii-and-tislelizumab-jsgr-her2-positive-gastric-gastroesophageal-junction",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "FDA oncology approval notifications index", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/oncology-cancerhematologic-malignancies-approval-notifications" },
      { label: "Jazz Pharmaceuticals approval release", url: "https://jazzpharma.gcs-web.com/news-releases/news-release-details/us-fda-approves-ziiherar-zanidatamab-hrii-and-without" },
      { label: "ClinicalTrials.gov HERIZON-GEA-01 registry", url: "https://clinicaltrials.gov/study/NCT05152147" }
    ]
  },
  {
    id: "gedatolisib", short: "Revtorpyk", name: "Gedatolisib + Fulvestrant", cancer: "Breast cancer",
    setting: "HR-positive / HER2-negative after endocrine progression", company: "Celcuity", phase: "Phase III",
    impact: "High", impactGroup: "high", maturity: 99, impactScore: 93,
    eventDate: "2026-07-14",
    headline: "PFS HR 0.24-0.33", headlineNote: "9.3 vs 2.0 months or 7.4 vs 2.0 in VIKTORIA-1",
    benefit: "FDA approved gedatolisib with fulvestrant, with or without palbociclib, for PIK3CA-wild-type HR-positive/HER2-negative metastatic breast cancer after endocrine progression, adding a large progression-free-survival gain in a setting where many patients have already exhausted first-line endocrine options.",
    safety: "The label carries warnings for stomatitis, dermatologic adverse reactions, hyperglycemia, and embryo-fetal toxicity. Overall survival data were immature at the approval analysis.",
    cost: "New intravenous targeted-therapy cost not yet officially posted", indiaPrice: "No official US list price, India price, or government procurement figure for Revtorpyk was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India launch unverified", launch: "FDA approval 14 July 2026",
    indiaCaveat: "No verified CDSCO approval, India launch date, or official reimbursement/procurement announcement for gedatolisib was identified.",
    limitations: "The pivotal trial was open-label, overall survival was immature with 25% deaths at the PFS analysis, and the approved label applies only to tumors without a detected PIK3CA mutation after prior metastatic endocrine therapy.",
    detailSections: [
      ["Event date / geography", "14 July 2026 FDA approval · United States", "wide"],
      ["Population / sample", "392 adults with locally advanced inoperable or metastatic HR-positive, HER2-negative breast cancer without a detected PIK3CA mutation following progression on or after at least one line of endocrine therapy in the metastatic setting", "wide"],
      ["Comparator", "Gedatolisib plus fulvestrant plus palbociclib, or gedatolisib plus fulvestrant, versus fulvestrant alone in the open-label randomized VIKTORIA-1 trial", "wide"],
      ["Primary endpoint", "Blinded independent central review progression-free survival for each gedatolisib arm versus fulvestrant alone; OS, ORR, and duration of response were additional endpoints", "wide"],
      ["Effect size detail", "Median PFS was 9.3 versus 2.0 months for the triplet arm (HR 0.24; 95% CI 0.17-0.35) and 7.4 versus 2.0 months for the doublet arm (HR 0.33; 95% CI 0.24-0.48). ORR was 32%, 28%, and 1%, respectively; median duration of response was 17.5 months and 12.0 months in the gedatolisib arms.", "wide"],
      ["Regulatory status", "FDA approved on 14 July 2026. No verified EMA, CDSCO, or other national authorization for gedatolisib was captured in this pass.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-gedatolisib-fulvestrant-or-without-palbociclib-hr-positive-her2-negative-locally",
    sourceLabel: "FDA approval notice"
  },
  {
    id: "pluvicto-mapmns", short: "Pluvicto + ARPI", name: "Pluvicto + ARPI in mAPMN/S Prostate Cancer", cancer: "Prostate cancer",
    setting: "PSMA-positive metastatic androgen pathway modulation-naive / sensitive", company: "Novartis", phase: "Phase III",
    impact: "High, OS immature", impactGroup: "high", maturity: 99, impactScore: 89,
    eventDate: "2026-07-31",
    headline: "rPFS HR 0.72", headlineNote: "PSMAddition; median rPFS not reached in either arm",
    benefit: "FDA approved lutetium Lu 177 vipivotide tetraxetan with an androgen receptor pathway inhibitor for PSMA-positive metastatic androgen pathway modulation-naive or -sensitive prostate cancer, moving radioligand therapy into an earlier metastatic setting when PSMA PET selection is positive.",
    safety: "Warnings include radiation exposure, myelosuppression, renal toxicity, embryo-fetal toxicity, and infertility; adverse reactions were consistent with prior Pluvicto experience.",
    cost: "High radioligand-therapy cost and nuclear-medicine delivery burden; official new-indication price not verified", indiaPrice: "No official India price, procurement figure, or CDSCO label update for this exact mAPMN/S combination indication was verified in this pass.",
    indiaStatus: "limited", indiaLabel: "US approved; India label unverified", launch: "FDA approval 31 July 2026",
    indiaCaveat: "Pluvicto access in India for prostate cancer could not be confirmed from an official current source for this exact newly approved US indication; no official India launch date, price, reimbursement, or procurement pathway for mAPMN/S use was verified.",
    limitations: "The open-label randomized trial improved radiographic progression-free survival, but median rPFS was not reached in either arm and overall survival was immature. Adoption depends on PSMA PET availability, radioligand manufacturing/logistics, radiation-safety infrastructure, renal and marrow monitoring, and payer access.",
    detailSections: [
      ["Event date / geography", "31 July 2026 FDA approval - United States; FDA collaborated with the UK MHRA through Project Orbis and other agency reviews were ongoing.", "wide"],
      ["Population / sample", "Adults with PSMA-positive metastatic androgen pathway modulation-naive or -sensitive prostate cancer; FDA notes this was previously referred to as metastatic hormone-sensitive prostate cancer. PSMAddition randomized 572 patients to Pluvicto plus ARPI and 572 to ARPI alone.", "wide"],
      ["Comparator", "Lutetium Lu 177 vipivotide tetraxetan every 6 weeks for six doses in combination with investigator-choice ARPI versus ARPI alone, with concurrent ADT or prior bilateral orchiectomy as applicable.", "wide"],
      ["Primary endpoint", "Radiographic progression-free survival by blinded independent central review; overall survival was an additional efficacy endpoint.", "wide"],
      ["Effect size detail", "Median rPFS was not reached in either arm; HR 0.72 (95% CI 0.58-0.90; p=0.002). FDA stated OS data were immature at the current analysis. Novartis earlier reported PSA-progression risk reduction of 58% (HR 0.42; 95% CI 0.30-0.59) as supportive PSMAddition biomarker evidence.", "wide"],
      ["Selection requirement", "Patients should be selected using Locametz or another approved PSMA PET product based on PSMA expression in tumors.", "wide"],
      ["Regulatory status", "FDA approved on 31 July 2026 one month ahead of the goal date. UK MHRA review was part of Project Orbis and was still ongoing in FDA's notice; no verified CDSCO or EMA authorization for this exact earlier-line indication was captured.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-lutetium-lu-177-vipivotide-tetraxetan-androgen-receptor-pathway-inhibitor-therapy",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      {
        label: "FDA oncology approval notifications index",
        url: "https://www.fda.gov/drugs/resources-information-approved-drugs/oncology-cancerhematologic-malignancies-approval-notifications"
      },
      {
        label: "Novartis PSMAddition PSA response update",
        url: "https://www.novartis.com/news/media-releases/new-psmaddition-data-show-58-lower-risk-psa-progression-pluvicto-metastatic-hormone-sensitive-prostate-cancer"
      },
      {
        label: "ClinicalTrials.gov PSMAddition registry",
        url: "https://clinicaltrials.gov/study/NCT04720157"
      }
    ]
  },
  {
    id: "iberdomide-iberd", short: "Zenbexus + IberDd", name: "Iberdomide + Daratumumab/Dexamethasone", cancer: "Multiple myeloma",
    setting: "Relapsed or refractory after 1+ prior line including PI and IMiD", company: "Bristol Myers Squibb", phase: "Phase III; accelerated approval",
    impact: "High in early-relapse myeloma, confirmatory benefit required", impactGroup: "high", maturity: 99, impactScore: 85,
    eventDate: "2026-08-13",
    headline: "MRD-negative CR 41.1% vs 20.7%", headlineNote: "Peer-reviewed EXCALIBER-RRMM; PFS confirmatory analysis ongoing",
    benefit: "FDA granted accelerated approval to iberdomide, marketed as Zenbexus, with daratumumab and hyaluronidase-fihj plus dexamethasone after at least one qualifying prior line. The full randomized Phase III EXCALIBER-RRMM MRD analysis was published in The Lancet Oncology and presented at IMS 2026 on 25 September, confirming substantially deeper responses than daratumumab, bortezomib, and dexamethasone.",
    safety: "The prescribing information includes boxed warnings for embryo-fetal toxicity and serious venous and arterial thromboembolism, plus warnings for neutropenia, infections, and secondary primary malignancies. In the peer-reviewed 420-patient analysis, Grade 3/4 neutropenia occurred in 84.3% versus 11.3%, Grade 3/4 infections in 39.2% versus 21.6%, and fatal infections in 2.0% versus 1.5%; peripheral sensory neuropathy was lower at 12.3% versus 42.6% for any grade and 2.9% versus 5.4% for Grade 3/4.",
    cost: "New oral CELMoD added to anti-CD38/dexamethasone regimen; official commercial price not verified", indiaPrice: "No official US list price, India price, CDSCO approval, reimbursement, procurement figure, or India launch date for Zenbexus was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "US accelerated approval; India unverified", launch: "FDA accelerated approval 13 August 2026",
    indiaCaveat: "EXCALIBER-RRMM included India sites, but no verified CDSCO authorization, India availability, official launch date, price, reimbursement decision, or procurement pathway for Zenbexus was identified. India relevance is currently indirect until a local regulatory or access action is official.",
    limitations: "Accelerated approval is based on MRD-negative complete response rather than mature progression-free or overall-survival benefit. The pivotal study was open-label, excluded patients refractory to prior anti-CD38 monoclonal antibody therapy or prior bortezomib, and the confirmatory PFS analysis in the 800-patient cohort remains ongoing. Continued approval may depend on verification of clinical benefit.",
    detailSections: [
      ["Event date / geography", "13 August 2026 FDA accelerated approval - United States; full Phase III MRD analysis published and presented at IMS 2026 in Glasgow on 25 September 2026.", "wide"],
      ["Population / sample", "Adults with relapsed or refractory multiple myeloma after one or two prior lines of therapy; the approved indication requires at least one prior line including a proteasome inhibitor and an immunomodulatory agent. Patients refractory to prior anti-CD38 monoclonal antibody therapy or prior bortezomib were excluded from EXCALIBER-RRMM.", "wide"],
      ["Comparator", "Iberdomide 1 mg with daratumumab and hyaluronidase-fihj plus dexamethasone versus daratumumab and hyaluronidase-fihj, bortezomib, and dexamethasone in the randomized, multicenter, open-label EXCALIBER-RRMM trial.", "wide"],
      ["Primary endpoint", "FDA identified MRD-negative complete response at any time as the major efficacy outcome measure for accelerated approval.", "wide"],
      ["Effect size detail", "At 15.7 months' median follow-up in the first 420 randomized patients, MRD-negative CR was 41.1% versus 20.7%, difference 20.4 percentage points (95% CI 11.5-28.6), odds ratio 2.75 (95% CI 1.77-4.30), p<0.0001. ORR was 88.9% versus 76.1%, and complete response or better was 45.9% versus 24.9%.", "wide"],
      ["Confirmatory endpoint", "Progression-free survival, the second dual primary endpoint, remains under evaluation in the approximately 800-patient confirmatory analysis cohort; no mature PFS or OS superiority claim is made.", "wide"],
      ["Regulatory status", "FDA accelerated approval on 13 August 2026. No verified EMA, CDSCO, or other national authorization for Zenbexus was captured in this pass; anticipated India launch remains no official date announced.", "wide"],
      ["Dose / administration", "Iberdomide 1 mg orally once daily on Days 1-21 of each 28-day cycle, with subcutaneous daratumumab and hyaluronidase-fihj plus dexamethasone until disease progression or unacceptable toxicity.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-grants-accelerated-approval-iberdomide-daratumumab-and-hyaluronidase-fihj-and-dexamethasone",
    sourceLabel: "FDA accelerated approval notice",
    supportingSources: [
      {
        label: "FDA oncology approval notifications index",
        url: "https://www.fda.gov/drugs/resources-information-approved-drugs/oncology-cancerhematologic-malignancies-approval-notifications"
      },
      {
        label: "ClinicalTrials.gov EXCALIBER-RRMM registry",
        url: "https://clinicaltrials.gov/study/NCT04975997"
      },
      {
        label: "Peer-reviewed EXCALIBER-RRMM publication",
        url: "https://doi.org/10.1016/S1470-2045(26)00450-X"
      },
      {
        label: "Bristol Myers Squibb IMS 2026 results release",
        url: "https://news.bms.com/news/corporate-financial/2026/Bristol-Myers-Squibb-Announces-First-Presentation-of-Results-for-ZENBEXUS-iberdomide-in-Combination-with-Daratumumab-from-Phase-3-EXCALIBER-RRMM-Trial-in-Relapsed-or-Refractory-Multiple-Myeloma/default.aspx"
      }
    ]
  },
  {
    id: "tudriqev-rp1", short: "Tudriqev + nivolumab", name: "Tudriqev + Nivolumab", cancer: "Melanoma",
    setting: "Unresectable advanced cutaneous melanoma after anti-PD-1 progression", company: "Replimune + Bristol Myers Squibb", phase: "Single-arm IGNYTE; accelerated approval",
    impact: "High unmet-need approval, confirmatory trial required", impactGroup: "high", maturity: 99, impactScore: 86,
    eventDate: "2026-08-06",
    headline: "ORR 24.2%", headlineNote: "Median DoR 14.1 months; accelerated approval",
    benefit: "FDA granted accelerated approval to vusolimogene oderparepvec-wtpg, a genetically modified oncolytic viral therapy marketed as Tudriqev, with nivolumab for adults with unresectable advanced cutaneous melanoma whose disease progressed on a PD-1-blocking antibody-based regimen.",
    safety: "Warnings and precautions include accidental exposure, herpetic infection or reactivation, injection-procedure complications, and immune-mediated events. Common adverse reactions included fatigue, pyrexia, infections, chills, musculoskeletal pain, gastrointestinal symptoms, injection-site reaction, rash, dyspnea, hemorrhage, edema, and abdominal pain.",
    cost: "New intratumoral oncolytic viral therapy plus nivolumab cost; official commercial price not verified", indiaPrice: "No official US price, India price, CDSCO approval, reimbursement, procurement figure, or India launch date for Tudriqev was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "US accelerated approval; India unverified", launch: "FDA accelerated approval 6 August 2026",
    indiaCaveat: "No verified CDSCO authorization, India availability, official launch date, price, reimbursement decision, or procurement pathway was identified. India relevance is currently indirect and depends on future local filing, import access, clinical capacity for intratumoral administration, and nivolumab combination affordability.",
    limitations: "Accelerated approval is based on objective response rate and duration of response from an open-label, multiregional, single-arm trial. Continued approval may depend on confirmatory trial verification of clinical benefit; the FDA advisory review previously highlighted interpretability concerns around single-arm evidence, injected-lesion response assessment, and isolating RP1's contribution from nivolumab.",
    detailSections: [
      ["Event date / geography", "6 August 2026 FDA accelerated approval - United States", "wide"],
      ["Population / sample", "IGNYTE enrolled 140 adults with Stage IIIB, IIIC, or IV unresectable advanced melanoma after disease progression on at least eight consecutive weeks of prior anti-PD-1-based therapy; FDA reported 91 patients with at least one noninjected lesion in the efficacy-evaluable population.", "wide"],
      ["Comparator", "No concurrent randomized comparator. The approval relies on single-arm response durability evidence, with confirmatory post-approval trial requirements.", "wide"],
      ["Primary endpoint", "Objective response rate and duration of response for accelerated approval.", "wide"],
      ["Effect size detail", "ORR was 24.2% with 95% CI 15.8%-34.3%; median duration of response was 14.1 months with 95% CI 10.7 months-not reached.", "wide"],
      ["Regulatory status", "FDA accelerated approval for Tudriqev with nivolumab in adult unresectable advanced cutaneous melanoma after PD-1-blocking antibody-based progression. FDA states Replimune must conduct post-approval trial(s) to verify and describe clinical benefit, and continued approval may be contingent on those results.", "wide"],
      ["Administration", "Intratumoral vusolimogene oderparepvec-wtpg every two weeks for eight consecutive doses, with nivolumab started intravenously at Week 3 according to nivolumab prescribing information.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-grants-accelerated-approval-vusolimogene-oderparepvec-wtpg-combination-nivolumab-melanoma",
    sourceLabel: "FDA accelerated approval notice",
    supportingSources: [
      {
        label: "FDA oncology approval notifications index",
        url: "https://www.fda.gov/drugs/resources-information-approved-drugs/oncology-cancerhematologic-malignancies-approval-notifications"
      },
      {
        label: "FDA advisory committee materials",
        url: "https://www.fda.gov/advisory-committees/cellular-tissue-and-gene-therapies-advisory-committee/2026-meeting-materials-cellular-tissue-and-gene-therapies-advisory-committee"
      },
      {
        label: "ClinicalTrials.gov IGNYTE registry",
        url: "https://clinicaltrials.gov/study/NCT03767348"
      }
    ]
  },
  {
    id: "selpercatinib", short: "Retevmo", name: "Tumor-Agnostic Selpercatinib", cancer: "RET fusion solid tumors",
    setting: "Locally advanced or metastatic, post-systemic therapy", company: "Eli Lilly and Company", phase: "Basket trial / registrational",
    impact: "High in biomarker-defined rare cancers", impactGroup: "high", maturity: 99, impactScore: 88,
    eventDate: "2026-07-14",
    headline: "ORR 47%", headlineNote: "Median DoR 24.5 months in LIBRETTO-001",
    benefit: "FDA converted selpercatinib's tumor-agnostic RET fusion indication to traditional approval, preserving a genomics-first option across multiple rare solid tumors where matched targeted therapies are uncommon and biopsy-quality molecular testing directly changes treatment choice.",
    safety: "The label warns of hepatotoxicity, interstitial lung disease or pneumonitis, hypertension, QT prolongation, hemorrhagic events, hypersensitivity, tumor lysis syndrome, impaired wound healing, hypothyroidism, embryo-fetal toxicity, and pediatric slipped capital femoral epiphysis.",
    cost: "Precision targeted-therapy cost remains high", indiaPrice: "No official India price, procurement figure, or tumor-agnostic RET-fusion label update for selpercatinib was verified in this pass.",
    indiaStatus: "limited", indiaLabel: "US approved; India solid-tumor label unverified", launch: "Traditional FDA approval 14 July 2026",
    indiaCaveat: "No verified CDSCO authorization, India launch update, or reimbursement/procurement announcement for this tumor-agnostic RET-fusion use was identified.",
    limitations: "The registrational evidence was single-arm and tumor-agnostic rather than randomized, with heterogeneous histologies and relatively sparse pediatric non-thyroid data, so effect size by tumor type and sequencing versus local standards still need case-by-case judgment.",
    detailSections: [
      ["Event date / geography", "14 July 2026 traditional FDA approval · United States", "wide"],
      ["Population / sample", "75 adults with RET fusion-positive solid tumors other than NSCLC and thyroid cancer in LIBRETTO-001, with pediatric and young-adult support from LIBRETTO-121 in refractory RET fusion-positive solid tumors", "wide"],
      ["Comparator", "Single-arm basket-trial evidence with no randomized control arm; activity was judged by response rate and response durability with additional support from prior RET-driven lung and thyroid cohorts", "wide"],
      ["Primary endpoint", "Overall response rate and duration of response", "wide"],
      ["Effect size detail", "ORR was 47% (95% CI 35-59) with a median duration of response of 24.5 months (95% CI 11.2-49.1). Adult responses were seen across colorectal, pancreatic, salivary, soft tissue sarcoma, cholangiocarcinoma, skin, unknown-primary, breast, bronchial carcinoid, ovarian, small-intestine, and neuroendocrine tumors.", "wide"],
      ["Regulatory status", "FDA granted traditional approval on 14 July 2026 after earlier accelerated approvals in adults and pediatric patients. No verified EMA or CDSCO tumor-agnostic RET-fusion authorization beyond this FDA action was captured in this pass.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-grants-traditional-approval-selpercatinib-locally-advanced-or-metastatic-ret-fusion-positive",
    sourceLabel: "FDA approval notice"
  },
  {
    id: "zidesamtinib", short: "Jideytro", name: "Zidesamtinib After ROS1 TKI", cancer: "Lung cancer",
    setting: "ROS1-positive metastatic after prior ROS1 inhibitor", company: "GSK / Nuvalent", phase: "Phase I/II registrational",
    impact: "High in resistant molecular subset", impactGroup: "high", maturity: 98, impactScore: 86,
    eventDate: "2026-07-22",
    headline: "ORR 44%", headlineNote: "12-month DoR rate 69% in ARROS-1",
    benefit: "GSK announced FDA approval of zidesamtinib for previously treated ROS1-positive non-small cell lung cancer, adding a new ROS1-selective option in a niche where resistance mutations and brain progression complicate sequencing after earlier ROS1 kinase inhibitors.",
    safety: "The released prescribing information lists oedema, peripheral neuropathy, constipation, fatigue and dyspnoea as the most common adverse reactions. Comparative tolerability versus other ROS1 inhibitors remains uncertain because the registrational evidence was single-arm.",
    cost: "Official launch pricing not yet verified", indiaPrice: "No official US list price, India price, or government procurement figure for Jideytro was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India launch unverified", launch: "US approval announced 22 July 2026",
    indiaCaveat: "No verified CDSCO approval, India launch date, or reimbursement/procurement announcement for zidesamtinib was identified.",
    limitations: "The approval was supported by a single-arm phase I/II cohort rather than a randomized comparator, and the labeled population is limited to adults previously treated with a ROS1 kinase inhibitor. The FDA oncology approvals index had not yet visibly incorporated this action in this pass, so the regulatory fact was captured from GSK's official release and the released US prescribing information.",
    detailSections: [
      ["Event date / geography", "22 July 2026 approval announcement · United States", "wide"],
      ["Population / sample", "117 adults with locally advanced or metastatic ROS1-positive non-small cell lung cancer previously treated with a ROS1 kinase inhibitor in the ARROS-1 registrational cohort", "wide"],
      ["Comparator", "Single-arm phase I/II evidence with no randomized control arm; activity was judged against response durability and unmet need after prior ROS1 TKI exposure", "wide"],
      ["Primary endpoint", "Confirmed objective response rate by blinded independent central review; duration of response was a key additional outcome", "wide"],
      ["Effect size detail", "Confirmed ORR was 44% (95% CI 34-53). Duration-of-response rates were 82% at 6 months and 69% at 12 months, with responses reported in patients with brain metastases and ROS1 resistance mutations.", "wide"],
      ["Regulatory status", "GSK announced FDA approval on 22 July 2026, ahead of the original 18 September 2026 target action date, and released US prescribing information. No verified EMA, CDSCO, or other national authorization for zidesamtinib was captured in this pass.", "wide"]
    ],
    source: "https://www.gsk.com/en-gb/media/press-releases/jideytro-zidesamtinib-approved-in-the-us-for-previously-treated-ros1-positive-non-small-cell-lung-cancer/",
    sourceLabel: "Official company release",
    supportingSources: [
      {
        label: "US prescribing information",
        url: "https://nuvalent.com/pdfs/jideytro-full-prescribing-information.pdf"
      },
      {
        label: "ClinicalTrials.gov registry",
        url: "https://clinicaltrials.gov/study/NCT05118789"
      }
    ]
  },
  {
    id: "neladalkib-alk-nsclc", short: "Nelkarmi", name: "Neladalkib After Prior ALK Therapy", cancer: "Lung cancer",
    setting: "ALK-positive locally advanced or metastatic NSCLC after alectinib, or after at least two ALK TKIs plus platinum chemotherapy", company: "GSK / Nuvalent", phase: "Phase I/II single-arm; FDA accelerated approval",
    impact: "High in resistant ALK-positive disease", impactGroup: "high", maturity: 96, impactScore: 86,
    eventDate: "2026-11-17",
    headline: "ORR 49% or 32%", headlineNote: "Durable responses in two previously treated cohorts",
    benefit: "FDA granted accelerated approval to neladalkib, marketed as Nelkarmi, for adults with locally advanced or metastatic ALK-positive non-small cell lung cancer after either alectinib as the only prior ALK inhibitor or at least two prior ALK inhibitors plus platinum-based chemotherapy. The action adds a biomarker-defined option after resistance to established ALK therapy.",
    safety: "Warnings include hepatotoxicity, renal toxicity, ocular toxicity, creatine phosphokinase elevation, and embryo-fetal toxicity. In the pooled safety population, common adverse reactions included hepatotoxicity, musculoskeletal pain, constipation, dysgeusia, peripheral neuropathy, edema, and fatigue; serious and fatal adverse reactions were reported.",
    cost: "Official US list price and total treatment cost were not reported or verified", indiaPrice: "No official India price, reimbursement decision, procurement figure, patient-assistance terms, or India cost-effectiveness result was reported or verified.",
    indiaStatus: "not-launched", indiaLabel: "US accelerated approval; India authorization unverified", launch: "FDA accelerated approval 17 November 2026",
    indiaCaveat: "No CDSCO authorization, India launch date, distributor, official price, reimbursement decision, procurement action, or named-patient access programme for neladalkib was verified.",
    limitations: "Accelerated approval rests on response rate and response durability from nonrandomized Phase I/II cohorts rather than progression-free or overall-survival benefit. The two labeled cohorts had different prior-treatment histories and should not be compared directly. Continued approval may depend on confirmatory evidence, and efficacy relative to other later-line ALK inhibitors remains unresolved.",
    detailSections: [
      ["Event date / geography", "17 November 2026 FDA accelerated approval - United States. The application received priority review, breakthrough therapy designation, and orphan drug designation.", "wide"],
      ["Population / sample", "ALKOVE-1 included 67 adults who had received alectinib as their only prior ALK TKI in the metastatic setting and 155 adults who had received at least two prior ALK TKIs plus platinum-based chemotherapy.", "wide"],
      ["Comparator", "Single-arm, open-label, multicohort Phase I/II evidence with no randomized control. Outcomes were assessed separately in the two labeled prior-treatment cohorts.", "wide"],
      ["Primary endpoint", "Confirmed objective response rate and duration of response by blinded independent central review using RECIST 1.1.", "wide"],
      ["Effect size detail", "After alectinib as the only prior ALK TKI, ORR was 49% (95% CI 37-62); 76% of responders had a response lasting at least 6 months and 52% at least 12 months. After at least two ALK TKIs plus platinum chemotherapy, ORR was 32% (95% CI 24-40); the corresponding duration-of-response proportions were 69% and 51%.", "wide"],
      ["Safety and monitoring", "The label warns of hepatic, renal, ocular, creatine-phosphokinase, and embryo-fetal toxicity. GSK reported serious adverse reactions in 30% and fatal adverse reactions in 1.1% of 656 exposed patients; these pooled safety data are not efficacy-cohort-specific. Liver and renal monitoring and CYP3A interaction management are required.", "wide"],
      ["Dose and regulatory status", "Neladalkib 150 mg orally once daily with or without food until progression or unacceptable toxicity. This is an FDA accelerated approval; confirmatory clinical benefit remains required. No EMA or CDSCO authorization, official India launch, price, reimbursement, or procurement action was verified.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/cancer-approvals/fda-grants-accelerated-approval-neladalkib-previously-treated-locally-advanced-or-metastatic-alk",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "GSK approval release", url: "https://us.gsk.com/en-us/media/press-releases/nelkarmi-neladalkib-approved-in-the-us-for-previously-treated-advanced-alk-positive-non-small-cell-lung-cancer/" },
      { label: "ClinicalTrials.gov ALKOVE-1 registry", url: "https://clinicaltrials.gov/study/NCT05384626" }
    ]
  },
  {
    id: "bezuclastinib-sunitinib-gist", short: "Ekitna + Sunitinib", name: "Bezuclastinib + Sunitinib After Imatinib-Treated Advanced GIST", cancer: "Gastrointestinal stromal tumor",
    setting: "Locally advanced unresectable or metastatic GIST after prior imatinib treatment", company: "Cogent Biosciences", phase: "Randomized Phase III; FDA approved",
    impact: "High in second-line advanced GIST", impactGroup: "high", maturity: 99, impactScore: 91,
    eventDate: "2026-11-24",
    headline: "PFS 16.5 vs 9.2 months", headlineNote: "HR 0.50 (95% CI 0.39-0.65); OS immature",
    benefit: "FDA approved bezuclastinib, marketed as Ekitna, in combination with sunitinib for adults with advanced gastrointestinal stromal tumors after prior imatinib. In PEAK, the combination halved the hazard of progression or death versus active-control sunitinib and increased objective response, establishing a new FDA-authorized second-line combination while overall survival remains immature.",
    safety: "The label carries a boxed warning for hepatotoxicity and a warning for embryo-fetal toxicity. Common adverse reactions and laboratory abnormalities included diarrhea, liver-transaminase elevation, hypertension, dysgeusia, nausea, hair-color change, fatigue, gastrointestinal symptoms, reduced appetite, stomatitis, rash, pyrexia, and cytopenias; liver testing is required before and during treatment.",
    cost: "Two-drug branded oral regimen; no official US list price or total treatment cost was reported or verified", indiaPrice: "No official India price, INR regimen estimate, reimbursement decision, procurement figure, patient-assistance terms, or India cost-effectiveness result was reported or verified.",
    indiaStatus: "not-launched", indiaLabel: "US approved and launched; India authorization unverified", launch: "FDA approval and US launch 24 November 2026",
    indiaCaveat: "No CDSCO authorization, India filing, launch date, distributor, official price, reimbursement decision, procurement action, or India patient-support programme for bezuclastinib was reported or verified. Cogent Connect is a US patient-support programme and should not be interpreted as India access.",
    limitations: "PEAK was open label, allowed crossover from sunitinib after centrally confirmed progression, and had immature overall-survival data, limiting survival interpretation. The pivotal population had imatinib-resistant or intolerant advanced GIST and excluded known PDGFRA-driven or succinate-dehydrogenase-deficient disease, so the result should not be generalized across all GIST biology. Long-term combination toxicity, adherence, cost, sequencing after progression, and outcomes outside trial eligibility remain unresolved.",
    detailSections: [
      ["Event date / geography", "24 November 2026 FDA approval and announced prescription availability - United States. FDA used Real-Time Oncology Review and the Assessment Aid; the application received priority review, breakthrough therapy designation for the combination, and orphan drug designation for bezuclastinib.", "wide"],
      ["Population / sample", "PEAK randomized 413 adults with histologically confirmed locally advanced unresectable or metastatic GIST after progression on or intolerance to imatinib. The trial registry excludes known PDGFRA driver mutations and known succinate-dehydrogenase deficiency from the pivotal previously treated population.", "wide"],
      ["Comparator", "Bezuclastinib 600 mg orally once daily plus sunitinib 37.5 mg once daily versus sunitinib 37.5 mg once daily alone, continued until progression or unacceptable toxicity. Patients assigned to sunitinib could cross over to the combination after blinded-independent-central-review-confirmed progression.", "wide"],
      ["Primary endpoint", "Progression-free survival by blinded independent central review using modified RECIST 1.1. Objective response rate and overall survival were additional efficacy endpoints.", "wide"],
      ["Effect size detail", "Median PFS was 16.5 months (95% CI 13.8-19.2) with bezuclastinib plus sunitinib versus 9.2 months (95% CI 7.2-11.0) with sunitinib, HR 0.50 (95% CI 0.39-0.65), two-sided p<0.0001. ORR was 46% (95% CI 39-53) versus 26% (95% CI 20-32), p<0.0001. Overall survival was immature.", "wide"],
      ["Safety and monitoring", "The boxed warning addresses hepatotoxicity. Cogent reported ALT or AST elevation in 43% with the combination, including 8% grade 3, and bilirubin elevation in 13%, including 0.5% grade 3; most first transaminase elevations occurred in the first four months. Baseline and ongoing AST, ALT, and bilirubin monitoring and label-directed interruption, dose reduction, or discontinuation are required.", "wide"],
      ["Dose, interactions, and regulatory status", "Bezuclastinib 600 mg once daily with sunitinib 37.5 mg once daily. The label advises avoiding UGT1A1 inhibitors and inducers and notes reduced hormonal-contraceptive concentrations. FDA approval is final for the specified US population; no EMA or CDSCO authorization, official India launch, price, reimbursement, or procurement action was verified.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/cancer-approvals/fda-approves-bezuclastinib-combination-sunitinib-advanced-gastrointestinal-stromal-tumors",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "Cogent Biosciences approval and launch release", url: "https://www.globenewswire.com/news-release/2026/11/24/3409390/0/en/cogent-biosciences-announces-fda-approval-and-launch-of-ekitna-bezuclastinib-for-the-treatment-of-patients-with-gastrointestinal-stromal-tumors-gist-who-have-received-prior-treatme.html" },
      { label: "ClinicalTrials.gov PEAK registry", url: "https://clinicaltrials.gov/study/NCT05208047" },
      { label: "ASCO/JCO PEAK primary-results abstract", url: "https://ascopubs.org/doi/10.1200/JCO.2026.44.16_suppl.11500" }
    ]
  },
  {
    id: "giredestrant-adjuvant-early-breast", short: "Wilserdly", name: "Adjuvant Giredestrant for ER-Positive Early Breast Cancer", cancer: "Breast cancer",
    setting: "ER-positive, HER2-negative Stage I-III early breast cancer at intermediate to high recurrence risk", company: "Genentech / Roche", phase: "Randomized Phase III; FDA approved",
    impact: "High in long-term adjuvant endocrine care", impactGroup: "high", maturity: 99, impactScore: 92,
    eventDate: "2026-11-23",
    headline: "3-year IDFS 92.4% vs 89.6%", headlineNote: "HR 0.70 (95% CI 0.57-0.87); OS immature",
    benefit: "FDA approved giredestrant, marketed as Wilserdly, as single-agent adjuvant endocrine therapy for adults with ER-positive, HER2-negative Stage I-III early breast cancer at intermediate to high risk of recurrence. The five-year oral regimen is the first SERD approved in this curative-intent setting and provides a statistically significant invasive disease-free-survival improvement over established endocrine monotherapy.",
    safety: "FDA warnings and precautions include bradycardia and embryo-fetal toxicity. Common adverse reactions and laboratory abnormalities included musculoskeletal pain, hot flash, fatigue, headache, nausea, bradycardia, cytopenias, liver-enzyme and metabolic abnormalities, and electrolyte or renal-laboratory changes; Roche reported discontinuation for adverse events in 5.3% versus 8.2% with standard endocrine therapy.",
    cost: "Five-year branded oral therapy; no official US list price or total course cost was reported or verified", indiaPrice: "No official India price, INR course estimate, reimbursement decision, procurement figure, patient-assistance terms, or India cost-effectiveness result was reported or verified.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India authorization unverified", launch: "FDA approval 23 November 2026",
    indiaCaveat: "No CDSCO authorization for this adjuvant indication, India launch date, distributor, official price, reimbursement decision, procurement action, or patient-support programme was reported or verified. Roche stated that additional regulatory filings are underway outside the United States but did not announce an India filing or launch date.",
    limitations: "Overall survival was immature at the interim IDFS analysis, and the absolute 36-month IDFS difference was 2.8 percentage points. The trial was open label, follow-up remains short relative to the prolonged recurrence horizon of ER-positive breast cancer, and the approval applies only to the defined intermediate-to-high-risk Stage I-III population. Long-term adherence, late toxicity, quality of life, cost, sequencing with adjuvant CDK4/6 inhibition, and mature survival remain important uncertainties.",
    detailSections: [
      ["Event date / geography", "23 November 2026 FDA approval - United States. The application received priority review. Roche described Wilserdly as the first new adjuvant endocrine therapy for this setting in more than 20 years; that historical characterization is sponsor-reported.", "wide"],
      ["Population / sample", "lidERA Breast Cancer randomized 4,170 adults with histologically confirmed ER-positive, HER2-negative Stage I-III early breast cancer at intermediate to high risk of recurrence; 2,084 received giredestrant and 2,086 received standard endocrine therapy.", "wide"],
      ["Comparator", "Giredestrant 30 mg orally once daily versus physician-choice tamoxifen, anastrozole, letrozole, or exemestane, planned for five years or until recurrence or unacceptable toxicity. Protocol-specified ovarian suppression was used where applicable.", "wide"],
      ["Primary endpoint", "Invasive disease-free survival, defined from randomization to ipsilateral invasive breast-tumor recurrence, locoregional invasive recurrence, distant recurrence, contralateral invasive breast cancer, or death from any cause. Overall survival was an additional efficacy endpoint.", "wide"],
      ["Effect size detail", "At the prespecified interim analysis, 36-month IDFS was 92.4% (95% CI 91.2-93.7) with giredestrant versus 89.6% (95% CI 88.1-91.0) with standard endocrine therapy, HR 0.70 (95% CI 0.57-0.87), two-sided p=0.0014. Overall-survival data were immature and no mature survival benefit has been established.", "wide"],
      ["Safety and monitoring", "Label precautions cover bradycardia and embryo-fetal toxicity. Common clinical and laboratory events included musculoskeletal pain, hot flash, fatigue, headache, nausea, bradycardia, cytopenias, liver-enzyme abnormalities, and metabolic, electrolyte, or renal-laboratory changes. Roche reported adverse-event discontinuation of 5.3% versus 8.2%; longer-term safety over the planned five-year course remains under follow-up.", "wide"],
      ["Dose and regulatory status", "Giredestrant 30 mg orally once daily with or without food for five years or until recurrence or unacceptable toxicity. FDA approval is final for the specified US population; no EMA or CDSCO authorization, official India launch, price, reimbursement, or procurement action for this adjuvant indication was verified.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/cancer-approvals/fda-approves-giredestrant-adjuvant-treatment-er-positive-her2-negative-stage-i-ii-and-iii-breast",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "Roche approval release", url: "https://www.roche.com/investors/updates/inv-update-2026-11-23" },
      { label: "ClinicalTrials.gov lidERA registry", url: "https://clinicaltrials.gov/study/NCT04961996" }
    ]
  },
  {
    id: "giredestrant-everolimus-esr1-breast", short: "Wilserdly + Everolimus", name: "Giredestrant + Everolimus for ESR1-Mutated Advanced Breast Cancer", cancer: "Breast cancer",
    setting: "ER-positive, HER2-negative, ESR1-mutated locally advanced or metastatic disease after recurrence during or after adjuvant endocrine therapy, or progression on at least one metastatic endocrine regimen", company: "Genentech / Roche", phase: "Randomized Phase III; FDA approved",
    impact: "High in ESR1-mutated endocrine-resistant disease", impactGroup: "high", maturity: 99, impactScore: 89,
    eventDate: "2026-11-16",
    headline: "PFS 10.0 vs 5.5 months", headlineNote: "HR 0.38 (95% CI 0.27-0.54); OS immature",
    benefit: "FDA approved the all-oral combination of giredestrant, marketed as Wilserdly, plus everolimus for adults with ER-positive, HER2-negative, ESR1-mutated locally advanced or metastatic breast cancer after qualifying endocrine recurrence or progression. FDA also authorized FoundationOne Liquid CDx as the companion diagnostic for specified ESR1 ligand-binding-domain mutations.",
    safety: "Common adverse reactions included stomatitis, rash, fatigue, diarrhea, musculoskeletal pain, pneumonitis, and nausea. Label warnings include bradycardia and embryo-fetal toxicity; everolimus-specific monitoring and toxicity management remain necessary.",
    cost: "Two branded oral therapies plus ctDNA companion testing; no official total US course price was reported or verified", indiaPrice: "No official India combination price, companion-test price, reimbursement decision, procurement figure, patient-assistance terms, or India cost-effectiveness result was reported or verified.",
    indiaStatus: "not-launched", indiaLabel: "US approved combination; India indication unverified", launch: "FDA approval 16 November 2026",
    indiaCaveat: "No CDSCO authorization for giredestrant or this combination indication, India launch date, distributor, validated local companion-diagnostic pathway, official price, reimbursement decision, procurement action, or patient-support program was verified.",
    limitations: "The approval applies only to tumors with specified ESR1 mutations detected by an FDA-authorized test and does not establish benefit in ESR1-wild-type disease. The trial was open label, overall survival was immature, and safety and cost reflect combined long-term endocrine and mTOR inhibition. Comparative sequencing against other ESR1-directed options and generalizability beyond the enrolled post-endocrine population remain unresolved.",
    detailSections: [
      ["Event date / geography", "16 November 2026 FDA approval - United States. The action was completed four weeks before the FDA goal date under Project Orbis with Health Canada and Israel participating in concurrent review.", "wide"],
      ["Population / sample", "evERA Breast Cancer randomized 373 adults with ER-positive, HER2-negative locally advanced or metastatic breast cancer; the FDA efficacy population comprised 207 participants with centrally detected ESR1 mutations.", "wide"],
      ["Comparator", "Giredestrant 30 mg orally once daily plus everolimus 10 mg once daily versus physician-choice exemestane, fulvestrant, or tamoxifen plus everolimus. Pre- or perimenopausal women and eligible men also received a GnRH agonist.", "wide"],
      ["Primary endpoint", "Investigator-assessed progression-free survival by RECIST 1.1; overall survival and objective response were additional efficacy endpoints.", "wide"],
      ["Effect size detail", "In the ESR1-mutated population, median PFS was 10.0 months (95% CI 8.1-12.9) versus 5.5 months (95% CI 3.8-5.6), HR 0.38 (95% CI 0.27-0.54), p<0.0001. ORR was 27% (95% CI 18-37) versus 14% (95% CI 8-22). OS was immature.", "wide"],
      ["Regulatory and diagnostic status", "FDA approved giredestrant plus everolimus and authorized FoundationOne Liquid CDx to identify specified ESR1 mutations. No EMA or CDSCO authorization for this exact combination indication, official India launch, price, reimbursement, or procurement action was verified.", "wide"],
      ["Dose and monitoring", "Giredestrant 30 mg orally once daily with or without food until progression or unacceptable toxicity, together with everolimus. Monitoring must cover stomatitis, pneumonitis, cytopenias, hepatic and metabolic abnormalities, infection, bradycardia, reproductive risk, and other label-specified toxicities.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/cancer-approvals/fda-approves-giredestrant-combination-everolimus-er-positive-her2-negative-esr1-mutated-locally",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      { label: "Roche approval release", url: "https://www.roche.com/media/releases/med-cor-2026-11-16b" },
      { label: "ClinicalTrials.gov evERA Breast Cancer registry", url: "https://clinicaltrials.gov/study/NCT05306340" }
    ]
  },
  {
    id: "cretostimogene", short: "Cretostimogene", name: "Cretostimogene in BCG-Unresponsive NMIBC", cancer: "Bladder cancer",
    setting: "High-risk non-muscle invasive with CIS, with or without Ta/T1", company: "CG Oncology", phase: "Phase III",
    impact: "High in bladder-sparing gap", impactGroup: "high", maturity: 88, impactScore: 82,
    eventDate: "2026-07-27",
    headline: "CR 75.5%", headlineNote: "Median DoR 27.9 months in BOND-003 Cohort C",
    benefit: "Peer-reviewed phase III evidence suggests a durable bladder-sparing option for high-risk BCG-unresponsive NMIBC with carcinoma in situ, a setting where radical cystectomy is often the default next step after failed intravesical therapy.",
    safety: "CG Oncology reported no grade 3 or higher treatment-related adverse events, no treatment-related discontinuations or deaths, and mainly short-lived lower-urinary-tract symptoms such as bladder spasm, urgency, dysuria and hematuria.",
    cost: "Investigational bladder-sparing therapy; no official commercial pricing", indiaPrice: "No official India price, procurement figure, or named-patient commercial access pathway was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "Investigational; India launch unverified", launch: "Peer-reviewed publication 27 July 2026",
    indiaCaveat: "No verified CDSCO approval, India launch date, or public reimbursement/procurement announcement for cretostimogene was identified.",
    limitations: "The evidence remains single-arm rather than randomized, the pivotal cohort was relatively small, and the product is still investigational. The care-changing signal is stronger after peer-reviewed publication, but cross-trial comparisons against existing BCG-unresponsive options remain inappropriate.",
    detailSections: [
      ["Event date / geography", "27 July 2026 Lancet Oncology publication of the global BOND-003 Cohort C phase III trial; no FDA approval or CDSCO authorization was verified in this pass.", "wide"],
      ["Population / sample", "112 enrolled patients with high-risk BCG-unresponsive NMIBC with CIS with or without concomitant high-grade Ta/T1 disease; 110 were efficacy-evaluable in the published dataset.", "wide"],
      ["Comparator", "Single-arm phase III study benchmarked against historical and contemporary BCG-unresponsive NMIBC outcomes rather than a randomized control arm.", "wide"],
      ["Primary endpoint", "Complete response at any time; duration of response, cystectomy-free survival, progression-free survival and safety were key secondary outcomes.", "wide"],
      ["Effect size detail", "CR at any time was 75.5% (95% CI 66.3-83.2). Estimated 12- and 24-month duration of response was 64.2% and 60.1%, with median duration of response 27.9 months. About 89% and 81% of patients remained cystectomy-free at 12 and 24 months, and 96.6% remained free from progression to muscle-invasive disease at 48 and 96 weeks.", "wide"],
      ["Regulatory status", "Investigational therapy. CG Oncology's release states the program has FDA Fast Track and Breakthrough Therapy designations for BCG-unresponsive high-risk NMIBC with CIS, but no new approval decision was visible in this 27-28 July 2026 pass.", "wide"]
    ],
    source: "https://ir.cgoncology.com/news-releases/news-release-details/cg-oncology-announces-publication-pivotal-phase-3-bond-003",
    sourceLabel: "Official company release",
    supportingSources: [
      {
        label: "Lancet Oncology abstract",
        url: "https://www.thelancet.com/journals/lanonc/article/PIIS1470-2045(26)00194-4/abstract"
      },
      {
        label: "ClinicalTrials.gov registry",
        url: "https://clinicaltrials.gov/study/NCT04452591"
      },
      {
        label: "Earlier JCO abstract with matching BOND-003 Cohort C efficacy figures",
        url: "https://ascopubs.org/doi/10.1200/JCO.2026.44.7_suppl.741"
      }
    ]
  },
  {
    id: "pembro-enfortumab-mibc", short: "Padcev + Keytruda", name: "Perioperative Pembrolizumab + Enfortumab", cancer: "Bladder cancer",
    setting: "Muscle-invasive, cystectomy-eligible", company: "Merck + Pfizer + Astellas Pharma", phase: "Phase III; FDA and EU approved",
    impact: "High", impactGroup: "high", maturity: 99, impactScore: 92,
    eventDate: "2026-10-21",
    headline: "EFS HR 0.53", headlineNote: "OS HR 0.65 in KEYNOTE-B15 / EV-304",
    benefit: "The European Commission approved perioperative pembrolizumab plus enfortumab vedotin for adults with resectable muscle-invasive bladder cancer regardless of cisplatin eligibility, extending the chemotherapy-free curative-intent option across the EU after randomized improvements in event-free and overall survival over gemcitabine/cisplatin in cisplatin-eligible patients.",
    safety: "Pembrolizumab retains immune-mediated and infusion-related toxicity risks. Enfortumab vedotin carries warnings for skin reactions, hyperglycemia, pneumonitis/interstitial lung disease, peripheral neuropathy, ocular disorders and infusion site extravasation.",
    cost: "High dual-agent perioperative immunotherapy plus ADC cost", indiaPrice: "No official US list-price update, India price, or government procurement figure for this perioperative regimen was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "US and EU approved; India perioperative label unverified", launch: "EU approval 21 October 2026; US approval 10 July 2026",
    indiaCaveat: "No verified CDSCO approval, India launch date, or official reimbursement/procurement announcement for this muscle-invasive bladder cancer use was identified.",
    limitations: "The pivotal trial was open-label and enrolled cisplatin-eligible surgical candidates. The EU label extends to adults regardless of cisplatin eligibility, supported by the broader perioperative evidence package, but KEYNOTE-B15 itself does not directly estimate benefit versus surgery alone in cisplatin-ineligible patients. Longer follow-up is still needed for cure durability and routine-practice tolerability; country-level reimbursement and commercial availability remain pending.",
    detailSections: [
      ["Event date / geography", "21 October 2026 European Commission approval · all 27 EU member states plus Iceland, Liechtenstein and Norway; national reimbursement and commercial-availability timing remains country specific", "wide"],
      ["Population / sample", "808 previously untreated adults with muscle-invasive bladder cancer who were candidates for radical cystectomy with pelvic lymph node dissection and were eligible for cisplatin-based chemotherapy", "wide"],
      ["Comparator", "Neoadjuvant pembrolizumab plus enfortumab vedotin followed by surgery and adjuvant pembrolizumab plus enfortumab vedotin versus neoadjuvant gemcitabine and cisplatin followed by surgery", "wide"],
      ["Primary endpoint", "Event-free survival by blinded independent central review; overall survival was an additional efficacy endpoint", "wide"],
      ["Effect size detail", "Median EFS was not reached versus 48.5 months; HR 0.53 (95% CI 0.41-0.70; p<0.0001). Median OS was not reached in either arm; HR 0.65 (95% CI 0.48-0.89; p=0.0029). Pathologic complete response was 55.8% (95% CI 50.8-60.7) versus 32.5% (95% CI 28.0-37.3).", "wide"],
      ["Regulatory status", "European Commission approved on 21 October 2026 for adults with resectable MIBC regardless of cisplatin eligibility, following the September CHMP recommendation. FDA approved the perioperative regimen on 10 July 2026. No verified CDSCO authorization, India launch date, official price, reimbursement decision, or procurement pathway was identified.", "wide"]
    ],
    source: "https://www.merck.com/news/european-commission-approves-keytruda-pembrolizumab-plus-padcev-enfortumab-vedotin-ejfv-as-perioperative-treatment-for-adults-with-resectable-muscle-invasive-bladder-cancer-mibc/",
    sourceLabel: "Merck European Commission approval release",
    supportingSources: [
      {
        label: "FDA approval notice and KEYNOTE-B15 evidence summary",
        url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-pembrolizumab-or-pembrolizumab-and-berahyaluronidase-alfa-pmph-each-enfortumab-vedotin"
      },
      {
        label: "ClinicalTrials.gov KEYNOTE-B15 / EV-304 record",
        url: "https://clinicaltrials.gov/study/NCT04700124"
      }
    ]
  },
  {
    id: "isatuximab-sc", short: "Sarclisa Escena", name: "Subcutaneous Isatuximab", cancer: "Multiple myeloma",
    setting: "Newly diagnosed + relapsed / refractory", company: "Sanofi", phase: "Noninferiority / phase II",
    impact: "Operationally high, clinical impact unproven", impactGroup: "moderate", maturity: 98, impactScore: 68,
    eventDate: "2026-07-09",
    headline: "ORR 71.1% vs 70.5%", headlineNote: "Subcutaneous route matched IV activity in IRAKLIA",
    benefit: "FDA approved subcutaneous isatuximab across three multiple myeloma regimens, a material care-delivery shift that could reduce chair-time burden and make anti-CD38 treatment logistics easier without losing short-term activity versus IV delivery in the pivotal noninferiority trial.",
    safety: "Label warnings include hypersensitivity and other administration reactions, neutropenia, infections, secondary primary malignancies, laboratory test interference and embryo-fetal toxicity.",
    cost: "Route-convenience value, but official pricing not verified", indiaPrice: "No official US list-price update, India price, or procurement figure for Sarclisa Escena was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India route unverified", launch: "FDA approval 9 July 2026",
    indiaCaveat: "No verified CDSCO approval, India launch announcement, or local delivery-system availability was identified for the subcutaneous product.",
    limitations: "The pivotal evidence established noninferior response and higher trough concentrations versus IV delivery, not superior survival or quality-of-life outcomes. Two of the three approved regimens relied on 74-patient phase II datasets rather than randomized route-comparison trials.",
    detailSections: [
      ["Event date / geography", "9 July 2026 FDA approval · United States", "wide"],
      ["Population / sample", "IRAKLIA randomized 531 previously treated patients; supporting single-arm phase II datasets enrolled 74 relapsed/refractory patients in IZALCO and 74 transplant-ineligible newly diagnosed patients in IsaSocut", "wide"],
      ["Comparator", "Subcutaneous isatuximab with pomalidomide/dexamethasone versus intravenous isatuximab with pomalidomide/dexamethasone in IRAKLIA; single-arm support for the carfilzomib/dexamethasone and VRd regimens", "wide"],
      ["Primary endpoint", "Overall response rate and steady-state trough concentration in IRAKLIA", "wide"],
      ["Effect size detail", "IRAKLIA ORR was 71.1% (95% CI 65.2-76.5) with subcutaneous dosing versus 70.5% (95% CI 64.7-75.9) with IV dosing; steady-state trough geometric mean ratio was 1.53 (90% CI 1.32-1.78). Supporting ORR was 79.7% (95% CI 68.8-88.2) in IZALCO and 97.3% (95% CI 90.6-99.7) in IsaSocut.", "wide"],
      ["Regulatory status", "FDA approved subcutaneous isatuximab-irfc across three multiple myeloma indications. No verified EMA, CDSCO or other national approval for the subcutaneous product was captured in this pass.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-isatuximab-irfc-subcutaneous-injection-multiple-myeloma-indications",
    sourceLabel: "FDA approval notice"
  },
  {
    id: "tregzi", short: "Tregzi", name: "Tregzi Transplant Cell Therapy", cancer: "Hematologic malignancies",
    setting: "Matched-donor myeloablative HSCT", company: "Orca Bio", phase: "Phase III",
    impact: "High", impactGroup: "high", maturity: 99, impactScore: 90,
    eventDate: "2026-06-30",
    headline: "cGVHD-free survival HR 0.26", headlineNote: "12-month cGFS 78% vs 38% in Precision-T",
    benefit: "FDA approved a personalized allogeneic Treg/HSPC/T-cell graft platform that reduced chronic GVHD or death after matched-donor transplant in adults with acute leukemias or MDS, addressing a major toxicity bottleneck in curative-intent blood-cancer care.",
    safety: "Common adverse reactions included mucositis, diarrhea, rash and infections. The label warns of graft failure, acute and chronic GVHD, infusion reactions, secondary malignancies, donor-origin malignancies and infectious-agent transmission.",
    cost: "Personalized transplant cell therapy; official price not verified", indiaPrice: "No official US list price, India price, or public procurement figure was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "US approved; India unverified", launch: "FDA approval 30 June 2026",
    indiaCaveat: "No verified CDSCO filing, India launch date, or transplant-center availability announcement was identified.",
    limitations: "Open-label transplant evidence in matched-donor myeloablative HSCT needs longer follow-up for relapse, late survival, generalizability beyond trial centers and eventual affordability/access assessment.",
    detailSections: [
      ["Event date / geography", "30 June 2026 FDA approval · United States; multicenter US trial", "wide"],
      ["Population / sample", "187 adults aged 19-65 years with AML, ALL, MDS or MPAL undergoing matched-donor allogeneic HSCT after myeloablative conditioning", "wide"],
      ["Comparator", "Unmanipulated allograft with tacrolimus plus methotrexate GVHD prophylaxis versus Tregzi followed by tacrolimus alone", "wide"],
      ["Primary endpoint", "Chronic GVHD-free survival, defined as death or moderate-to-severe chronic GVHD after transplant", "wide"],
      ["Effect size detail", "Median cGFS was not estimable versus 7.3 months; HR 0.26 (95% CI 0.14-0.47). Moderate-to-severe chronic GVHD at 12 months was 12.6% versus 44.0%; HR 0.19 (95% CI 0.08-0.43).", "wide"],
      ["Regulatory status", "FDA approved with priority review, orphan drug designation and RMAT designation. No verified EMA, CDSCO or other national approval was captured in this pass.", "wide"]
    ],
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-allogeneic-regulatory-t-cell-based-immunotherapy-hspc-and-t-cells-vldq-use-matched",
    sourceLabel: "FDA approval notice",
    supportingSources: [
      {
        label: "Official company release",
        url: "https://orcabio.com/orca-bios-tregzi-receives-u-s-fda-approval-as-first-and-only-precision-engineered-cell-therapy-for-allogeneic-transplant-in-adults-with-hematological-malignanciesorca-bio-adds-east/"
      }
    ]
  },
  {
    id: "durvalumab", short: "Durvalumab", name: "Neoadjuvant Durvalumab", cancer: "Breast cancer",
    setting: "Early triple-negative", company: "AstraZeneca", phase: "Phase II",
    impact: "Moderate-high", impactGroup: "moderate", maturity: 67, impactScore: 73,
    headline: "OS HR 0.33", headlineNote: "Long-term follow-up at median 86.4 months",
    benefit: "Improved invasive disease-free, distant disease-free and overall survival despite no decisive overall pCR improvement. Suggests durable immune priming may be possible without routine adjuvant continuation.",
    safety: "Checkpoint blockade can cause permanent endocrinopathies and serious immune pneumonitis, hepatitis, colitis and other organ toxicity.",
    cost: "High; shorter duration could save cost", indiaPrice: "Imfinzi 500 mg revised MRP ₹1.713 lakh; pharmacy listings approximately ₹1.47-₹1.71 lakh.",
    indiaStatus: "available", indiaLabel: "Product available", launch: "Already launched",
    indiaCaveat: "The GeparNuevo early-TNBC use is not an established Indian labeled indication.",
    limitations: "Small phase II trial and no direct comparison with current perioperative pembrolizumab standard.",
    source: "https://ascopubs.org/doi/10.1200/JCO-25-02311"
  },
  {
    id: "talentop", short: "TALENTOP", name: "Liver Resection After Atezolizumab/Bevacizumab", cancer: "Hepatocellular carcinoma",
    setting: "Macrovascular invasion, no extrahepatic metastasis, disease controlled after induction", company: "Investigator-led / Shanghai Roche-funded", phase: "Phase III",
    impact: "High in selected responders, OS pending", impactGroup: "high", maturity: 90, impactScore: 86,
    eventDate: "2026-08-20",
    headline: "TTF HR 0.60", headlineNote: "Median 20.4 vs 11.8 months; p=0.015",
    benefit: "In the randomized TALENTOP trial, liver resection followed by atezolizumab plus bevacizumab prolonged time to treatment failure versus continued atezolizumab plus bevacizumab in carefully selected patients with locally advanced hepatocellular carcinoma that remained resectable after induction systemic therapy.",
    safety: "Grade 3-4 treatment-related adverse events occurred in 39% of assessed surgical-group patients versus 21% with maintenance therapy. Two treatment-related deaths occurred in the surgery group, from abnormal liver function and liver failure, underscoring the added perioperative and hepatic risk.",
    cost: "Adds major liver surgery and perioperative care to atezolizumab/bevacizumab; official comparative cost not reported", indiaPrice: "No official Indian regimen cost, surgery-package price, reimbursement decision, or procurement figure was verified in this pass.",
    indiaStatus: "limited", indiaLabel: "Evidence from China; India pathway unverified", launch: "Published online 20 August 2026; not a new product approval",
    indiaCaveat: "No India sites, CDSCO action, national guideline adoption, reimbursement decision, or implementation pathway was identified. Applicability depends on multidisciplinary selection, hepatobiliary surgical capacity, liver reserve, access to atezolizumab/bevacizumab, and local HCC epidemiology.",
    limitations: "China-only, open-label trial in a highly selected post-induction subgroup: 201 of 489 enrolled patients were randomized after disease control and resectability assessment. The primary endpoint was time to treatment failure rather than overall survival; follow-up was 18.4 months, overall-survival benefit was not reported, and surgical-group toxicity and two treatment-related deaths require careful interpretation.",
    detailSections: [
      ["Event date / geography", "20 August 2026 PubMed/Lancet online visibility; 24 hospitals in China.", "wide"],
      ["Population / sample", "489 treatment-naive patients with hepatocellular carcinoma, macrovascular invasion, and no extrahepatic metastasis entered induction. After disease control and resectability assessment, 201 were randomized: surgery n=101 and maintenance n=100.", "wide"],
      ["Comparator", "Three-cycle atezolizumab/bevacizumab induction plus one atezolizumab cycle, followed by liver resection and 12 months of atezolizumab/bevacizumab versus maintenance atezolizumab/bevacizumab without resection.", "wide"],
      ["Primary endpoint", "Independent-review time to treatment failure: local recurrence or RECIST 1.1 progression, new extrahepatic spread, or death.", "wide"],
      ["Effect size detail", "At median follow-up of 18.4 months, median time to treatment failure was 20.4 months with surgery versus 11.8 months with maintenance; HR 0.60 (95% CI 0.39-0.91), p=0.015.", "wide"],
      ["Safety detail", "Grade 3-4 treatment-related adverse events occurred in 32/83 assessed surgical-group patients (39%) and 21/100 maintenance patients (21%). Two treatment-related deaths occurred in the surgery group.", "wide"],
      ["Regulatory status", "Randomized clinical evidence for a treatment strategy, not a new FDA, EMA, CDSCO, or other product authorization. Trial registration NCT04649489 remains ongoing.", "wide"]
    ],
    source: "https://doi.org/10.1016/S0140-6736(26)01252-3",
    sourceLabel: "Lancet phase III publication",
    supportingSources: [
      {
        label: "PubMed abstract and indexing record",
        url: "https://pubmed.ncbi.nlm.nih.gov/42624156/"
      },
      {
        label: "ClinicalTrials.gov TALENTOP registry",
        url: "https://clinicaltrials.gov/study/NCT04649489"
      }
    ]
  },
  {
    id: "intismeran", short: "Intismeran", name: "Personalized mRNA Neoantigen Therapy", cancer: "Melanoma",
    setting: "Completely resected high-risk stage IIB-IV cutaneous melanoma", company: "Moderna + Merck / MSD", phase: "Randomized double-blind Phase III",
    impact: "Potentially transformative; OS immature", impactGroup: "high", maturity: 92, impactScore: 98,
    eventDate: "2026-10-24",
    headline: "RFS HR 0.58", headlineNote: "INTerpath-001; 24-month RFS 82.2% vs 70.0%",
    benefit: "In INTerpath-001, adjuvant intismeran autogene plus pembrolizumab reduced the hazard of recurrence or death by 42% and distant metastasis or death by 38% versus pembrolizumab alone after complete resection of stage IIB-IV melanoma. This is the first positive randomized Phase III dataset for an individualized mRNA neoantigen therapy, but overall survival remains immature and the product is not approved.",
    safety: "Treatment-related adverse events occurred in 95.8% versus 90.0%, with grade 3-5 events in 14.2% versus 13.4%. Pyrexia (52.2%), injection-site pain (51.0%), and fatigue (38.5%) were the most common events with intismeran plus pembrolizumab; no new safety signal was reported.",
    cost: "Investigational individualized mRNA neoantigen therapy; official commercial pricing not available", indiaPrice: "No official US price, India price, CDSCO approval, reimbursement, procurement figure, or India launch date for intismeran was verified in this pass.",
    indiaStatus: "not-launched", indiaLabel: "Investigational; India unverified", launch: "Detailed Phase III data presented 24 October 2026; no regulatory approval or launch date announced",
    indiaCaveat: "No verified CDSCO authorization, India availability, official launch date, price, reimbursement decision, or procurement pathway was identified. India relevance depends on regulatory filing, individualized manufacturing turnaround, tumor-sequencing access, and pembrolizumab affordability.",
    limitations: "Overall survival remains immature, median follow-up was 24.6 months, and the individualized manufacturing pathway depends on adequate tumour material and turnaround time. The larger apparent benefit after six months came from a prespecified piecewise sensitivity analysis and must not replace the primary ITT estimate. Full peer-reviewed publication, quality-of-life results, regulatory review, commercial price, and real-world manufacturing performance remain pending.",
    detailSections: [
      ["Event date / geography", "Detailed results presented 24 October 2026 at ESMO Congress in Madrid; global INTerpath-001 trial in completely resected stage IIB-IV cutaneous melanoma.", "wide"],
      ["Population / sample", "1,137 patients with high-risk resected stage IIB-IV cutaneous melanoma, randomized 2:1 after complete surgical resection; 755 and 380 patients were included in the reported safety populations.", "wide"],
      ["Comparator", "Intismeran 1 mg every three weeks for up to nine doses plus pembrolizumab 400 mg every six weeks for up to nine cycles versus placebo plus pembrolizumab for approximately one year.", "wide"],
      ["Primary endpoint", "Recurrence-free survival, defined as time from randomization to local, locoregional, regional or distant recurrence, or death from any cause, assessed by investigator.", "wide"],
      ["Effect size detail", "At 24.6 months median follow-up, RFS HR was 0.58 (95% CI 0.45-0.75; p<0.001) and 24-month RFS was 82.2% versus 70.0%. DMFS HR was 0.62 (95% CI 0.45-0.85; p=0.002) and 24-month DMFS was 88.5% versus 80.2%. Medians were not reached.", "wide"],
      ["Safety detail", "Treatment-related adverse events occurred in 95.8% versus 90.0%; grade 3-5 events occurred in 14.2% versus 13.4%. Pyrexia, injection-site pain, and fatigue were the most frequent events in the intismeran arm.", "wide"],
      ["Regulatory status", "Investigational. Merck and Moderna said they are engaging regulators, but no FDA, EMA, CDSCO, or other authorization, official price, reimbursement decision, or launch date was verified.", "wide"]
    ],
    source: "https://www.merck.com/news/merck-and-moderna-will-present-results-from-landmark-phase-3-interpath-001-trial-for-intismeran-autogene-plus-keytruda-pembrolizumab-at-esmo-2026-presidential-symposium/",
    sourceLabel: "Detailed Phase III sponsor disclosure",
    supportingSources: [
      {
        label: "ClinicalTrials.gov INTerpath-001 registry",
        url: "https://clinicaltrials.gov/study/NCT05933577"
      },
      {
        label: "JCO 2026 Phase IIb five-year update",
        url: "https://ascopubs.org/doi/10.1200/JCO-26-00835"
      },
      {
        label: "Merck/Moderna ASCO 2026 Phase IIb release",
        url: "https://www.merck.com/news/moderna-and-merck-present-5-year-data-for-intismeran-autogene-in-combination-with-keytruda-pembrolizumab-in-patients-with-high-risk-stage-iii-iv-melanoma-following-complete-resection-at-the-20/"
      }
    ]
  },
  {
    id: "pemigatinib", short: "Pemigatinib", name: "First-line Pemigatinib", cancer: "Cholangiocarcinoma",
    setting: "FGFR2-rearranged", company: "Incyte", phase: "Phase III",
    impact: "High in biomarker subset", impactGroup: "high", maturity: 94, impactScore: 88,
    headline: "ORR 47% vs 15%", headlineNote: "PFS 8.3 vs 6.8 months",
    benefit: "Improved response and progression-free survival over chemotherapy in a molecularly selected population. The result supports early broad genomic testing.",
    safety: "FGFR inhibition requires monitoring for hyperphosphatemia, ocular toxicity, nail and skin changes, stomatitis and dose interruption.",
    cost: "Very high", indiaPrice: "No verified Indian MRP. US $20,286 per 14 tablets converts to about ₹19.4 lakh, or about ₹3.34 crore annually; not an Indian selling price.",
    indiaStatus: "limited", indiaLabel: "No verified domestic launch", launch: "No public India date",
    indiaCaveat: "Named-patient import may be possible; first-line positioning requires indication-specific approval.",
    limitations: "Applies to a small FGFR2-rearranged subset and depends on timely, high-quality molecular testing.",
    source: "https://ascopubs.org/doi/10.1200/JCO-26-00788"
  },
  {
    id: "amivantamab", short: "Amivantamab", name: "Amivantamab in Refractory CRC", cancer: "Colorectal cancer",
    setting: "RAS/BRAF wild-type", company: "Johnson & Johnson / Janssen", phase: "Phase Ib/II",
    impact: "Promising, not practice-changing", impactGroup: "early", maturity: 43, impactScore: 61,
    headline: "ORR 19%–29%", headlineNote: "Median PFS 3.7–5.7 months",
    benefit: "Activity was notable after prior anti-EGFR therapy and in right-sided disease, where conventional EGFR antibodies can be less reliable.",
    safety: "Grade 3 or higher rash 7%, acneiform dermatitis 4% and hypoalbuminemia 4%; infusion reactions and skin toxicity add operational burden.",
    cost: "Very high", indiaPrice: "US $3,894 per 350 mg vial converts to about ₹3.72 lakh per vial; not an Indian market price.",
    indiaStatus: "limited", indiaLabel: "Trial / import context", launch: "No public India date for colorectal cancer",
    indiaCaveat: "Rybrevant approvals in other tumor settings do not establish colorectal-cancer use.",
    limitations: "Small nonrandomized cohorts, biomarker-intensive selection, no survival comparison and high acquisition cost.",
    source: "https://ascopubs.org/doi/10.1200/JCO-25-02187"
  },
  {
    id: "sigvotatug", short: "Sigvotatug", name: "Integrin Beta-6 ADC", cancer: "Lung cancer",
    setting: "Advanced NSCLC", company: "Pfizer / Seagen", phase: "Phase I",
    impact: "Promising", impactGroup: "early", maturity: 24, impactScore: 57,
    headline: "ORR 29% in subgroup", headlineNote: "PFS 6.4 months; response duration 12.8 months",
    benefit: "The taxane-naive nonsquamous subgroup signal appears favorable to historical docetaxel expectations, with long response duration among responders.",
    safety: "Peripheral sensory neuropathy is a key cumulative toxicity. At the selected schedule, 19% discontinued for treatment-emergent events.",
    cost: "Unknown; likely high ADC cost", indiaPrice: "No commercial price.",
    indiaStatus: "not-launched", indiaLabel: "Not launched", launch: "No announced date; late-2020s at earliest is an inference",
    indiaCaveat: "Phase III efficacy, safety and subsequent global and CDSCO approvals are required.",
    limitations: "First-in-human, heterogeneous dosing and populations, historical comparator and no validated routine selection biomarker.",
    source: "https://ascopubs.org/doi/10.1200/JCO-25-02016"
  },
  {
    id: "sacituzumab", short: "Sacituzumab", name: "Neoadjuvant Sacituzumab Govitecan", cancer: "Bladder cancer",
    setting: "Cisplatin-ineligible MIBC", company: "Gilead Sciences", phase: "Phase II",
    impact: "Exploratory", impactGroup: "early", maturity: 52, impactScore: 42,
    headline: "ypT0N0-x 29.5%", headlineNote: "24-month event-free survival 71.4%",
    benefit: "Provides proof that TROP2-directed therapy is active in muscle-invasive bladder cancer and may support future subtype-guided ADC selection.",
    safety: "Neutropenia, diarrhea and infection are central concerns. Two early deaths led to dose reduction and prophylaxis; one death was treatment-related.",
    cost: "High", indiaPrice: "Import listings approximately ₹1.85-₹1.90 lakh per 180–200 mg vial; supplier quotes, not official MRP.",
    indiaStatus: "limited", indiaLabel: "Imported product; study use not launched", launch: "No public India date for this indication",
    indiaCaveat: "The SURE-01 regimen needs comparative confirmation and regulatory review.",
    limitations: "Small single-arm evidence, protocol changes, incomplete cystectomy assessment and a stronger contemporary benchmark.",
    source: "https://ascopubs.org/doi/10.1200/JCO-26-00142"
  }
];

const ratings = [
  ["Exploratory", "An early signal that generates a hypothesis but is not reliable enough to guide routine treatment."],
  ["Promising", "Clinically interesting activity that justifies further study, but is insufficient by itself for broad routine adoption."],
  ["Promising, not practice-changing yet", "A relevant signal remains short of randomized confirmation, mature survival, approval, affordability or feasibility."],
  ["Moderate impact", "Meaningful benefit with limits in magnitude, population, safety, cost or evidence maturity."],
  ["High impact", "Robust evidence shows a clinically meaningful advantage over a relevant current-care comparator."],
  ["High impact, pending survival", "Strong evidence on an accepted intermediate endpoint while definitive long-term outcomes remain incomplete."],
  ["Potentially transformative", "An unusually large, durable or mechanistically novel result that could change strategy if confirmed."],
  ["Operationally high, clinical impact unproven", "A tool performs its operational task well, but has not yet shown better patient outcomes."]
];

const technologies = [
  { name: "AI trial matching", metric: "98.7% sensitivity", text: "At a lower threshold, with 97.6% specificity and 99.7% negative predictive value.", proof: 82 },
  { name: "Routine-lab ML", metric: "AUC 0.84", text: "Seven-variable model predicted monoclonal protein within five years.", proof: 58 },
  { name: "Oncology AI adoption", metric: "93% want training", text: "Workforce readiness and governance lag behind growing use.", proof: 43 }
];

const asco2025Followup = [
  {
    id: "matterhorn", program: "Durvalumab + FLOT", trial: "MATTERHORN", cancer: "Gastric / GEJ cancer",
    company: "AstraZeneca", status: "approved", statusLabel: "FDA approved",
    ascoSignal: "Phase III EFS benefit; recurrence or death risk reduced by 29%.",
    currentMilestone: "FDA approval · 25 Nov 2025",
    assessment: "The ASCO signal completed the conference-to-label pathway within six months. FDA authorized perioperative durvalumab with FLOT followed by durvalumab for resectable gastric or GEJ adenocarcinoma.",
    conferenceSource: "https://ascopost.com/issues/july-25-2025/plenary-highlights-across-tumor-types-reflect-advances-in-research-improvements-in-care-and-changes-in-practice/",
    currentSource: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-durvalumab-resectable-gastric-or-gastroesophageal-junction-adenocarcinoma"
  },
  {
    id: "db09", program: "Trastuzumab deruxtecan + pertuzumab", trial: "DESTINY-Breast09", cancer: "Breast cancer",
    company: "Daiichi Sankyo + AstraZeneca", status: "approved", statusLabel: "FDA approved",
    ascoSignal: "First-line HER2-positive metastatic breast cancer PFS benefit over THP.",
    currentMilestone: "FDA approval · 15 Dec 2025",
    assessment: "The regimen moved into the US first-line label. FDA reported median PFS of 40.7 versus 26.9 months, while overall survival was still immature at approval.",
    conferenceSource: "https://www.asco.org/about-asco/press-center/news-releases/advances-diagnostics-immunotherapy-precision-medicine-2025-asco-annual-meeting-press-program",
    currentSource: "https://www.fda.gov/drugs/drug-approvals-and-databases/fda-approves-fam-trastuzumab-deruxtecan-nxki-pertuzumab-unresectable-or-metastatic-her2-positive"
  },
  {
    id: "keynote689", program: "Perioperative pembrolizumab", trial: "KEYNOTE-689", cancer: "Head and neck cancer",
    company: "Merck / MSD", status: "approved", statusLabel: "FDA approved",
    ascoSignal: "Event-free survival improvement in resectable locally advanced HNSCC.",
    currentMilestone: "FDA approval · 12 Jun 2025",
    assessment: "FDA approved the PD-L1 CPS ≥1 regimen immediately after ASCO: neoadjuvant pembrolizumab, adjuvant pembrolizumab with radiotherapy with or without cisplatin, then pembrolizumab alone.",
    conferenceSource: "https://www.asco.org/about-asco/press-center/news-releases/advances-diagnostics-immunotherapy-precision-medicine-2025-asco-annual-meeting-press-program",
    currentSource: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-neoadjuvant-and-adjuvant-pembrolizumab-resectable-locally-advanced-head-and-neck"
  },
  {
    id: "rusfertide", program: "Rusfertide", trial: "VERIFY", cancer: "Polycythemia vera",
    company: "Takeda + Protagonist Therapeutics", status: "review", statusLabel: "Priority review",
    ascoSignal: "Weekly hepcidin mimetic more than doubled clinical response and reduced phlebotomy burden.",
    currentMilestone: "FDA NDA priority review · 27 Feb 2026",
    assessment: "The molecule remains investigational but has crossed into formal regulatory review. FDA's target review period is Q3 2026; approval is not yet established.",
    conferenceSource: "https://ascopost.com/issues/july-25-2025/plenary-highlights-across-tumor-types-reflect-advances-in-research-improvements-in-care-and-changes-in-practice/",
    currentSource: "https://www.takeda.com/newsroom/newsreleases/2026/nda-rusfertide/"
  },
  {
    id: "camizestrant", program: "Camizestrant + CDK4/6 inhibitor", trial: "SERENA-6", cancer: "Breast cancer",
    company: "AstraZeneca", status: "approved", statusLabel: "FDA accelerated approval",
    ascoSignal: "ctDNA-guided switch at emergent ESR1 mutation improved median PFS from 9.2 to 16.0 months.",
    currentMilestone: "FDA accelerated approval · 4 Sep 2026",
    assessment: "FDA granted accelerated approval to Etcamah for a ctDNA-guided switch with palbociclib, ribociclib, or abemaciclib after emergent ESR1 mutation detection and no radiographic progression, resolving the prior US review watch while leaving confirmatory post-approval evidence and access questions open.",
    conferenceSource: "https://ascopost.com/issues/july-25-2025/plenary-highlights-across-tumor-types-reflect-advances-in-research-improvements-in-care-and-changes-in-practice/",
    currentSource: "https://www.fda.gov/news-events/press-announcements/fda-grants-accelerated-approval-new-breast-cancer-treatment",
    secondarySource: "https://www.ema.europa.eu/en/medicines/human/EPAR/etcamah"
  },
  {
    id: "atomic", program: "Atezolizumab + mFOLFOX6", trial: "ATOMIC", cancer: "Colon cancer",
    company: "Genentech / Roche + NCI Alliance", status: "approved", statusLabel: "FDA approved",
    ascoSignal: "Three-year DFS 86.4% versus 76.6% in stage III dMMR colon cancer; HR 0.50.",
    currentMilestone: "FDA adjuvant approval · 8 Oct 2026",
    assessment: "FDA approved intravenous atezolizumab with fluoropyrimidine-oxaliplatin chemotherapy for adults and children aged 2 years or older with stage III dMMR colon cancer, and the subcutaneous hyaluronidase formulation for patients aged 12 years or older weighing at least 40 kg. The approval converts the earlier guideline signal into a US label while overall survival remains immature.",
    conferenceSource: "https://www.asco.org/about-asco/press-center/news-releases/large-national-cancer-institute-funded-trial-atezolizumab-chemotherapy",
    currentSource: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-atezolizumab-combination-chemotherapy-stage-iii-mismatch-repair-deficient-colon-cancer",
    secondarySource: "https://www.nejm.org/doi/full/10.1056/NEJMoa2507874"
  },
  {
    id: "nivopostop", program: "Postoperative nivolumab + chemoradiotherapy", trial: "NIVOPOSTOP", cancer: "Head and neck cancer",
    company: "Bristol Myers Squibb + GORTEC", status: "development", statusLabel: "Follow-up ongoing",
    ascoSignal: "Disease-free survival 63.1% versus 52.5% in high-risk resected HNSCC.",
    currentMilestone: "ASCO 2026 post-hoc follow-up",
    assessment: "The DFS signal persists in follow-up analyses, including across lymph-node dissection extent. No FDA approval for the NIVOPOSTOP regimen was verified; KEYNOTE-689 pembrolizumab has separately gained a US perioperative label.",
    conferenceSource: "https://ascopost.com/issues/july-25-2025/plenary-highlights-across-tumor-types-reflect-advances-in-research-improvements-in-care-and-changes-in-practice/",
    currentSource: "https://ascopubs.org/doi/10.1200/JCO.2026.44.16_suppl.6001"
  },
  {
    id: "ascent04", program: "Sacituzumab govitecan + pembrolizumab", trial: "ASCENT-04 / KEYNOTE-D19", cancer: "Breast cancer",
    company: "Gilead + Merck / MSD", status: "approved", statusLabel: "FDA approved",
    ascoSignal: "First-line PFS benefit versus chemotherapy + pembrolizumab in PD-L1-positive metastatic TNBC.",
    currentMilestone: "FDA approval · 24 Jun 2026",
    assessment: "The ASCO 2025 signal completed the conference-to-label path in just over a year. FDA approved the PD-L1 CPS ≥10 first-line combination on 24 June 2026 and, in the same action, added a separate Trodelvy monotherapy pathway for PD-1/PD-L1-ineligible disease based on ASCENT-03.",
    conferenceSource: "https://www.askgileadmedical.com/docs/conference/2025_ASCO_BC_Trodelvy_Tolaney_ASCENT-04%20Oral_30May2025_Final_Unbranded%40pdf",
    currentSource: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-sacituzumab-govitecan-hziy-monotherapy-and-combination-pembrolizumab-first-line",
    secondarySource: "https://www.nejm.org/doi/full/10.1056/NEJMoa2508959"
  }
];

asco2025Followup.push(
  {
    id: "cpost", program: "Adjuvant cemiplimab", trial: "C-POST", cancer: "Cutaneous squamous cell carcinoma",
    company: "Regeneron", status: "approved", statusLabel: "FDA approved",
    ascoSignal: "Adjuvant phase III DFS benefit after surgery and radiation in high-risk disease.",
    currentMilestone: "FDA approval · 8 Oct 2025",
    assessment: "FDA approved cemiplimab for adults at high risk of recurrence after surgery and radiation. The label followed the ASCO presentation by about four months.",
    conferenceSource: "https://www.asco.org/about-asco/press-center/news-releases/advances-diagnostics-immunotherapy-precision-medicine-2025-asco-annual-meeting-press-program",
    currentSource: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-cemiplimab-rwlc-adjuvant-treatment-cutaneous-squamous-cell-carcinoma"
  },
  {
    id: "amplitude", program: "Niraparib + abiraterone + prednisone", trial: "AMPLITUDE", cancer: "Prostate cancer",
    company: "Johnson & Johnson / Janssen", status: "approved", statusLabel: "FDA approved",
    ascoSignal: "Phase III rPFS benefit in HRR-altered metastatic castration-sensitive prostate cancer.",
    currentMilestone: "FDA approval · 12 Dec 2025",
    assessment: "FDA narrowed the approved population to BRCA2-mutated mCSPC because exploratory analyses indicated the overall benefit was primarily attributable to BRCA2-mutated disease.",
    conferenceSource: "https://www.asco.org/about-asco/press-center/news-releases/adding-niraparib-standard-treatment-may-slow-cancer-growth",
    currentSource: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-niraparib-and-abiraterone-acetate-plus-prednisone-brca2-mutated-metastatic-castration"
  },
  {
    id: "can2409", program: "CAN-2409 + valacyclovir + radiotherapy", trial: "PrTK03", cancer: "Prostate cancer",
    company: "Candel Therapeutics", status: "development", statusLabel: "BLA preparation",
    ascoSignal: "Phase III DFS improvement in intermediate-to-high-risk localized prostate cancer.",
    currentMilestone: "BLA targeted for Q4 2026; not yet submitted",
    assessment: "The pivotal trial was positive, but the product remains investigational. The stated Q4 2026 BLA timing is a company target and not a regulatory decision.",
    conferenceSource: "https://ascopubs.org/doi/10.1200/JCO.2025.43.16_suppl.5000",
    currentSource: "https://ir.candeltx.com/news-releases/news-release-details/candel-therapeutics-presents-positive-phase-3-can-2409-results"
  }
);

const followupDetails = {
  matterhorn: {
    presentation: "1 June 2025 · Plenary LBA5", design: "Global randomized double-blind phase III", population: "948; resectable stage II–IVA gastric/GEJ adenocarcinoma", comparator: "Perioperative FLOT + placebo",
    endpoint: "Event-free survival", effect: "At FDA review: median EFS not reached vs 32.8 months; HR 0.71 (95% CI 0.58–0.86). OS HR 0.78 (95% CI 0.63–0.96). pCR 19.2% vs 7.2%.",
    safety: "Immune-mediated adverse reactions and FLOT toxicity; FDA notes the trial did not isolate the contribution of neoadjuvant versus adjuvant durvalumab.",
    us: "Approved 25 November 2025.", eu: "Project Orbis partner reviews were ongoing in the FDA notice; current final EU status not verified in this review.", india: "Durvalumab is marketed in India, but CDSCO approval for this exact perioperative gastric/GEJ regimen was not verified.",
    evidenceDelta: "ASCO EFS signal matured to positive OS and a US label.", adoption: "Requires perioperative FLOT capability, immunotherapy funding and coordination across surgery and medical oncology.", nextDecision: "Regional approvals, reimbursement and real-world uptake.", confidence: "High: phase III publication plus FDA action."
  },
  db09: {
    presentation: "ASCO 2025 · late-breaking phase III", design: "Global randomized three-arm phase III", population: "1,157; untreated advanced/metastatic HER2-positive breast cancer", comparator: "Taxane + trastuzumab + pertuzumab (THP)",
    endpoint: "Blinded independent PFS", effect: "At FDA review: median PFS 40.7 vs 26.9 months; HR 0.56 (95% CI 0.44–0.71). ORR 87% vs 81%; OS immature.",
    safety: "T-DXd carries boxed warning for interstitial lung disease/pneumonitis; nausea, marrow toxicity and cardiac monitoring remain relevant.",
    us: "Approved with pertuzumab for first-line metastatic HER2-positive breast cancer on 15 December 2025.", eu: "Current final status not verified in this review.", india: "Enhertu and pertuzumab access and exact first-line combination labeling require current CDSCO and market verification.",
    evidenceDelta: "Large PFS gain translated to a first-line US label; OS remains immature.", adoption: "May displace taxane-based induction but increases ADC exposure, ILD surveillance and acquisition cost.", nextDecision: "OS maturation, CNS outcomes, regional labels and reimbursement.", confidence: "High: randomized phase III plus FDA action."
  },
  keynote689: {
    presentation: "ASCO 2025 · phase III", design: "Randomized open-label phase III", population: "714; resectable stage III–IVA locally advanced HNSCC", comparator: "Surgery followed by standard adjuvant radiotherapy ± cisplatin",
    endpoint: "Event-free survival", effect: "FDA authorized the regimen for PD-L1 CPS ≥1; exact effect estimates should be read from the label/publication.",
    safety: "Adds perioperative immune toxicity to surgery and radiotherapy; hypothyroidism, diarrhea and immune-mediated organ toxicity require monitoring.",
    us: "Approved 12 June 2025 for PD-L1 CPS ≥1.", eu: "Current final status not verified in this review.", india: "Pembrolizumab is marketed, but this exact perioperative HNSCC indication was not verified with CDSCO.",
    evidenceDelta: "Conference evidence translated almost immediately to the first US perioperative HNSCC approval.", adoption: "Requires preoperative PD-L1 testing and coordination before surgery; treatment duration and cost are substantial.", nextDecision: "Long-term efficacy, regional approvals and implementation outside trial centers.", confidence: "High: phase III plus FDA action."
  },
  rusfertide: {
    presentation: "1 June 2025 · Plenary LBA3", design: "Global randomized placebo-controlled phase III", population: "293; phlebotomy-dependent polycythemia vera despite standard care", comparator: "Placebo + standard care",
    endpoint: "Clinical response / phlebotomy avoidance and hematocrit control", effect: "More than doubled clinical response in the ASCO report; NDA includes 32- and 52-week VERIFY data plus long-term phase II evidence.",
    safety: "Weekly self-injection; generally tolerated in trials. Full approved-label safety is unavailable because the product remains investigational.",
    us: "NDA accepted with priority review on 27 February 2026; target action in Q3 2026.", eu: "No verified authorization.", india: "No verified launch, price or CDSCO filing.",
    evidenceDelta: "Moved from positive phase III to formal NDA review.", adoption: "Could reduce repeated phlebotomy burden; payer value will depend on price, durability and thrombosis-related outcomes.", nextDecision: "FDA decision targeted for Q3 2026.", confidence: "High for review status; approval outcome unknown."
  },
  camizestrant: {
    presentation: "1 June 2025 · Plenary LBA4", design: "Global randomized double-blind phase III; ctDNA-triggered switch", population: "HR+/HER2− advanced breast cancer with emergent ESR1 mutation before radiographic progression", comparator: "Continue aromatase inhibitor + same CDK4/6 inhibitor",
    endpoint: "Progression-free survival", effect: "Median PFS 16.0 vs 9.2 months; HR 0.44. The unresolved question is whether earlier switching improves outcomes compared with switching at clinical progression.",
    safety: "FDA highlighted visual impairment, low heart rate and QTc prolongation, with common adverse reactions including headache, diarrhea, nausea, fatigue, asthenia, musculoskeletal pain, decreased appetite and dizziness. The practical burden still includes serial ctDNA testing alongside continued CDK4/6 exposure.",
    us: "FDA granted accelerated approval on 4 September 2026 for Etcamah with palbociclib, ribociclib, or abemaciclib in adults with ER-positive, HER2-negative advanced or metastatic breast cancer whose ESR1 mutation is detected in circulating tumor DNA after at least six months of first-line endocrine therapy with a CDK4/6 inhibitor and who have no disease progression.", eu: "European Commission approved Etcamah on 23 July 2026 for ER-positive, HER2-negative locally advanced or metastatic breast cancer with detected ESR1 mutation and no disease progression during first-line endocrine therapy plus a CDK4/6 inhibitor.", india: "No verified approval, launch, price, reimbursement, procurement pathway, or CDSCO filing was identified in this pass.",
    evidenceDelta: "The ASCO/NEJM signal has now crossed into both EU authorization and US accelerated approval. FDA previously debated the pre-progression switch question at ODAC, so the label remains a conditional accelerated-approval milestone rather than final proof of survival or post-progression sequencing advantage.", adoption: "Requires serial ctDNA testing, validated ESR1 assay access, coordinated switching before radiographic progression, CDK4/6 partner selection, cardiac/QTc and visual-toxicity monitoring, and payer comfort with an earlier branded oral SERD step.", nextDecision: "FDA confirmatory requirements, mature survival/post-progression outcomes, reimbursement uptake, and any official India filing or launch announcement.", confidence: "High for the trial result and FDA/EU regulatory milestones; survival maturation and access remain unsettled."
  },
  atomic: {
    presentation: "1 June 2025 · Plenary LBA1", design: "International multicenter randomized open-label phase III", population: "712 patients after complete resection of stage III dMMR colon cancer: 711 adults and one pediatric patient; median age 64 years and 53.9% had T4, N2, or both high-risk features", comparator: "Atezolizumab plus 12 cycles of mFOLFOX6 followed by six months of atezolizumab monotherapy versus 12 cycles of mFOLFOX6 alone",
    endpoint: "Investigator-assessed disease-free survival; overall survival and adverse events were secondary endpoints", effect: "At 40.9 months median follow-up, three-year DFS was 86.3% (95% CI 81.8-89.8) versus 76.2% (95% CI 70.9-80.6); HR 0.50 (95% CI 0.35-0.73), p<0.001. Median DFS was not reached in either arm; overall survival remained immature.",
    safety: "Grade 3 or 4 adverse events occurred in 84.1% with atezolizumab plus mFOLFOX6 versus 71.9% with mFOLFOX6 alone. FDA labeling warns about immune-mediated adverse reactions, infusion reactions, allogeneic transplant complications, and embryo-fetal toxicity.",
    cost: "One year of branded immunotherapy plus six months of fluoropyrimidine-oxaliplatin chemotherapy. No official US total-course price, India regimen price, reimbursement decision, procurement figure, or cost-effectiveness result for this exact adjuvant indication was reported or verified.",
    us: "FDA approved intravenous atezolizumab with a fluoropyrimidine and oxaliplatin on 8 October 2026 for adults and pediatric patients aged 2 years or older with stage III dMMR colon cancer. FDA also approved atezolizumab-hyaluronidase for patients aged 12 years or older who weigh at least 40 kg.", eu: "No European Commission authorization for this exact adjuvant stage III dMMR colon indication was verified in this pass.", india: "Roche India lists Tecentriq as marketed for other oncology indications, but no CDSCO authorization, official India regimen price, reimbursement decision, procurement action, or announced India launch date was verified for adjuvant stage III dMMR colon cancer.",
    evidenceDelta: "The ASCO 2025 DFS signal progressed through peer-reviewed publication and guideline incorporation to a US approval for both intravenous and eligible subcutaneous administration.", adoption: "Requires universal MMR testing, six months of combination therapy, a total year of atezolizumab exposure, management of additional immune and chemotherapy toxicity, and funding while overall survival remains immature.", nextDecision: "Overall-survival maturation, European and Indian regulatory decisions, guideline implementation, pediatric experience, reimbursement, and real-world treatment completion.", confidence: "High: randomized Phase III evidence, peer-reviewed publication, and FDA approval; overall survival, long-term toxicity, and non-US access remain unsettled.", verifiedThrough: "10 October 2026"
  },
  nivopostop: {
    presentation: "1 June 2025 · Plenary LBA2", design: "Randomized phase III", population: "High-risk resected locally advanced HNSCC", comparator: "Postoperative cisplatin-radiotherapy",
    endpoint: "Disease-free survival", effect: "DFS 63.1% vs 52.5% at just over 2.5 years; subsequent ASCO 2026 post-hoc analysis found benefit was not altered by lymph-node dissection extent.",
    safety: "Adds concurrent and maintenance nivolumab to an already toxic postoperative chemoradiotherapy pathway.",
    us: "No FDA approval for this exact regimen verified.", eu: "No verified authorization.", india: "Nivolumab is marketed, but this postoperative regimen is not verified as approved.",
    evidenceDelta: "Additional subgroup follow-up supports consistency but does not substitute for a regulatory decision.", adoption: "Competes conceptually with the separately approved KEYNOTE-689 perioperative pembrolizumab pathway; sequencing and population differences matter.", nextDecision: "Full publication, regulatory strategy and comparative guideline positioning.", confidence: "Moderate-high: phase III abstract plus post-hoc follow-up."
  },
  ascent04: {
    presentation: "30 May 2025 · oral phase III", design: "Global randomized open-label phase III", population: "443; untreated PD-L1 CPS ≥10 locally advanced/metastatic TNBC", comparator: "Physician's-choice chemotherapy + pembrolizumab",
    endpoint: "Progression-free survival", effect: "FDA review: median PFS 11.2 vs 7.8 months; HR 0.65 (95% CI 0.51–0.84). ORR 61% vs 55%. ASCO 2026 reported PFS2 HR 0.67 (95% CI 0.48–0.95).",
    safety: "Sacituzumab carries boxed warnings for diarrhea and neutropenia; pembrolizumab adds immune-mediated toxicity. Overall survival remained immature in the FDA approval notice.",
    us: "Approved 24 June 2026 for PD-L1 CPS ≥10 unresectable locally advanced or metastatic TNBC in combination with pembrolizumab.", eu: "No verified EMA authorization in this pass.", india: "Trodelvy may be accessed through import channels, but no verified CDSCO approval for this PD-L1-positive first-line regimen was identified.",
    evidenceDelta: "Conference and NEJM evidence progressed to FDA approval; the same FDA action also created a separate first-line monotherapy pathway for PD-1/PD-L1-ineligible disease based on ASCENT-03.", adoption: "Requires PD-L1 testing, infusion capacity, neutropenia and diarrhea management, and affordability alongside pembrolizumab.", nextDecision: "Regional approvals, reimbursement decisions and any official India filing or launch announcement.", confidence: "High: phase III evidence, peer-reviewed publication and FDA action.", verifiedThrough: "25 June 2026"
  },
  cpost: {
    presentation: "ASCO 2025 · Abstract 6001", design: "Randomized double-blind placebo-controlled phase III", population: "415; high-risk CSCC after surgery and radiation", comparator: "Placebo",
    endpoint: "Disease-free survival", effect: "Median DFS not reached vs 49.4 months; HR 0.32 (95% CI 0.20–0.51); p<0.0001.",
    safety: "Immune-mediated adverse reactions, infusion reactions and transplant-related precautions apply.",
    us: "Approved 8 October 2025.", eu: "Current final status not verified in this review.", india: "No verified CDSCO approval or Indian price for this adjuvant indication.",
    evidenceDelta: "Large DFS benefit translated to a US adjuvant label in four months.", adoption: "Requires precise high-risk definition after surgery and radiotherapy; immune toxicity and one-year treatment burden matter.", nextDecision: "OS follow-up, regional access and guideline implementation.", confidence: "High: phase III plus FDA action."
  },
  amplitude: {
    presentation: "ASCO 2025 · phase III", design: "Randomized double-blind phase III", population: "696; HRR-altered metastatic castration-sensitive prostate cancer", comparator: "Placebo + abiraterone/prednisone + ADT",
    endpoint: "Radiographic progression-free survival", effect: "In 323 BRCA2-mutated patients: rPFS HR 0.46 (95% CI 0.32–0.66); median not estimable vs 26 months. Non-BRCA2 exploratory HR 0.88.",
    safety: "Myelosuppression, MDS/AML, cardiovascular and hepatic toxicity, hypokalemia, fluid retention, fractures and other labeled warnings.",
    us: "Approved 12 December 2025 only for BRCA2-mutated mCSPC.", eu: "Current final status not verified.", india: "Akeega availability and this exact mCSPC label were not verified.",
    evidenceDelta: "Regulatory review narrowed a broad HRR trial signal to the BRCA2 subgroup where benefit was concentrated.", adoption: "Requires validated BRCA2 testing and management of overlapping PARP, abiraterone and prednisone toxicity.", nextDecision: "OS maturation, regional approvals and testing uptake.", confidence: "High: phase III plus FDA subgroup-specific action."
  },
  can2409: {
    presentation: "3 June 2025 · Abstract 5000", design: "Randomized double-blind placebo-controlled phase III under FDA SPA", population: "745; intermediate-to-high-risk localized prostate cancer receiving EBRT ± short ADT", comparator: "Placebo + valacyclovir + standard radiotherapy",
    endpoint: "Disease-free survival", effect: "DFS HR 0.70; p=0.0155. Prostate cancer-specific outcome HR 0.62; p=0.0046. Two-year biopsy pCR 80.4% vs 63.6%.",
    safety: "Treatment-related serious adverse events 1.7% vs 2.2%; common events were generally self-limited flu-like symptoms, fever and chills.",
    us: "Investigational; company targets BLA submission in Q4 2026.", eu: "No verified filing or approval.", india: "No verified clinical or commercial availability.",
    evidenceDelta: "Positive pivotal evidence has not yet reached application submission.", adoption: "Intratumoral gene delivery must integrate with radiotherapy workflow; manufacturing, procedure logistics and confirmatory regulatory review remain.",
    nextDecision: "Whether the planned Q4 2026 BLA is submitted and accepted.", confidence: "High for trial report; filing date is company guidance."
  }
};

asco2025Followup.forEach(item => Object.assign(item, followupDetails[item.id]));

const watchlistSignals = [
  {
    id: "galleri",
    title: "FDA approves Galleri as an add-on screening test; mortality benefit remains unproven",
    short: "Galleri FDA approval",
    category: "Screening / diagnostics",
    status: "negative",
    statusLabel: "FDA-approved adjunct; UK randomized primary endpoint negative",
    geography: "United States approval; US and UK clinical evidence",
    cancer: "Multiple solid tumors and hematologic malignancies",
    issue: "FDA premarket approval P260005 for GRAIL's prescription multi-cancer detection blood test. It complements, and does not replace, guideline-recommended screening. A positive signal requires diagnostic confirmation.",
    organization: "US FDA and GRAIL, Inc.; NHS-Galleri and PATHFINDER 2 investigators",
    population: "US label: adults 50 years and older not undergoing or referred for evaluation of suspected cancer. NHS-Galleri randomized 142,250 asymptomatic adults aged 50-78.",
    comparator: "US PATHFINDER 2 was prospective and single-arm. UK NHS-Galleri randomized usual screening with or without three annual blood tests. FDA diagnostic performance analyses are distinct from the UK randomized clinical outcome.",
    endpoint: "12-month episode sensitivity, specificity and positive predictive value; UK primary endpoint was stage III-IV diagnoses in 12 prespecified cancers.",
    effect: "FDA: sensitivity 35.0% (95% CI 29.8-40.5) in PATHFINDER 2 and 31.6% (28.5-34.8) in the analyzed first UK round; specificity 99.85% (99.75-99.91) and 99.74% (99.61-99.82), respectively. UK randomized primary endpoint was negative: 706 vs 688 stage III-IV diagnoses, IRR 1.03 (95% CI 0.92-1.14); stage IV secondary IRR 0.86 (0.74-1.00).",
    safety: "About two thirds of cancers diagnosed during follow-up were not detected. False positives can lead to imaging, biopsies and anxiety; false negatives can delay care. Under 1% had trial-related adverse events in the UK randomized trial; none were serious.",
    whyMatters: "The first US multi-cancer detection approval creates a prescription screening option, but detection accuracy and a favorable regulatory decision are not proof that screening saves lives.",
    whoAffected: "US adults considering screening; primary care, diagnostic and screening programs; regulators and payers.",
    decisionImpact: "Approved in the US only as an adjunct within the labeled population. No new coverage or population-screening recommendation is inferred. Continue established screening; the test does not diagnose or exclude cancer.",
    evidenceStrength: "FDA approval order and performance summary; peer-reviewed randomized UK primary analysis separately informs clinical utility.",
    limitations: "Sensitivity varied by cancer and stage. UK primary endpoint failed; mortality, overdiagnosis, broader diagnostic burden and cost-effectiveness are unresolved. UK first-round performance is not the three-round aggregate.",
    nextMilestone: "FDA-required post-approval study of approximately 35,000 participants with three years of follow-up; longer clinical utility and mortality data.",
    verification: "FDA approved 15 December; GRAIL SEC exhibit verifies price. The September panel vote was advisory; it did not constitute approval.",
    source: "https://www.fda.gov/medical-devices/recently-approved-devices/galleri-p260005",
    secondarySource: "https://www.accessdata.fda.gov/cdrh_docs/pdf26/P260005b.pdf",
    indiaImpact: "CDSCO authorization, routine India availability, India price, public coverage and procurement not verified. No official India launch date announced.",
    cost: "US self-pay price USD 799, down from USD 949 as of 15 December; approximately INR 73,678 at INR 92.2130/USD (15 December FBIL benchmark). Currency conversion only, not an India price or cost of follow-up.",
    date: "15 December 2026"
  },
  {
    id: "celestimo-phase3-dec26",
    title: "CELESTIMO extends progression-free survival in relapsed follicular lymphoma, with more severe infections",
    short: "CELESTIMO Phase III",
    category: "Randomized Phase III and safety",
    status: "published",
    statusLabel: "Peer-reviewed Phase III; overall survival benefit not shown",
    geography: "Global multicenter trial; ASH presentation in the US",
    cancer: "Relapsed or refractory follicular lymphoma",
    issue: "Fixed-duration mosunetuzumab plus lenalidomide; not a new approval of the combination.",
    organization: "Roche / Genentech and CELESTIMO investigators",
    population: "404 adults randomized after at least one prior systemic line; separate US extension not included in this comparison.",
    comparator: "Open-label randomized Phase III (NCT04712097): mosunetuzumab plus lenalidomide versus rituximab plus lenalidomide.",
    endpoint: "Independent-review progression-free survival (PFS); overall survival, responses and harms secondary.",
    effect: "Median follow-up 42.9 months; PFS not reached vs 41.1 months, HR 0.70 (95% CI 0.51-0.96; p=0.027); 3-year PFS 64.0% vs 54.7%. Complete response 88.2% vs 64.0%. OS HR 0.94 (95% CI 0.60-1.50, rounded as reported); no survival benefit established.",
    safety: "Grade 3/4 adverse events 72.4% vs 59.5%; grade 3/4 infections 35.0% vs 17.4%. COVID-era accrual may affect absolute rates.",
    whyMatters: "Provides peer-reviewed benefit-harm evidence for a fixed-duration doublet against a relevant active control, with distinct infection and resource implications.",
    whoAffected: "Previously treated patients, lymphoma services, regulators and payers.",
    decisionImpact: "Informs submission and follow-up, not a new label. Existing later-line monotherapy permissions do not authorize this earlier-line combination.",
    evidenceStrength: "The Lancet full trial report, corroborated by ASH and Roche; earlier abstract/topline did not constitute a new December 15 result.",
    limitations: "Open label, pandemic-era infections, no proven OS benefit and no head-to-head result against other bispecific combinations.",
    nextMilestone: "Regulatory decisions and mature overall survival; monitor infection and real-world delivery.",
    verification: "The Lancet first published 15 December 2026; ASH LBA-1 and NCT04712097.",
    source: "https://doi.org/10.1016/S0140-6736(26)02364-0",
    secondarySource: "https://www.hematology.org/News-and-Media/Press-Releases/2026/Mosunetuzumab-Lenalidomide-Doublet-Reduces-Disease-Progression",
    indiaImpact: "No India authorization, availability, reimbursement or procurement verified for this specific indication.",
    cost: "Regimen-specific original-currency and INR cost not verified; no official India launch date announced for this use.",
    date: "15 December 2026"
  },
  {
    id: "magnetismm32-elranatamab-rrmm-2026",
    title: "MagnetisMM-32 quantifies interim myeloma PFS benefit and infection burden",
    short: "MagnetisMM-32 Phase III",
    category: "Randomized Phase III and safety",
    status: "conference",
    statusLabel: "ASH detailed Phase III analysis; overall survival immature",
    geography: "Global multicenter trial; ASH presentation in the US",
    cancer: "Relapsed or refractory multiple myeloma after anti-CD38 treatment and lenalidomide",
    issue: "Trial of elranatamab as monotherapy in earlier relapse; not a new approval.",
    organization: "Pfizer and MagnetisMM-32 investigators",
    population: "523 randomized (263 versus 260) after 1-4 prior lines including anti-CD38 therapy and lenalidomide.",
    comparator: "Open-label randomized Phase III (NCT06152575) against investigator choice of EloPd, PVd or Kd.",
    endpoint: "Blinded independent review PFS; OS, response, MRD and safety secondary.",
    effect: "At 9.6 months median follow-up: PFS HR 0.41 (95% CI 0.30-0.57; p<0.0001); median not reached vs 11.4 months (95% CI 8.3-13.9). Twelve-month PFS 74.1% (67.3-79.7) vs 48.3% (40.6-55.6). ORR 79.5% vs 57.3%; OS immature.",
    safety: "Grade 3/4 infections 26.7% vs 18.1%; grade 5 infections 0.8% vs 1.6%. Grade 3/4 treatment-emergent adverse events 72.9% vs 66.9%. Prophylactic immunoglobulin replacement in 90.2% of elranatamab recipients.",
    whyMatters: "The detailed comparative analysis adds the missing effect size and quantifies the infection-prevention resources accompanying the result.",
    whoAffected: "Patients with earlier relapse after both prior therapies and centers delivering bispecific therapy.",
    decisionImpact: "Supports regulatory review, not automatic extension of later-line labels or efficacy comparisons with other bispecifics.",
    evidenceStrength: "Randomized active-control interim data from ASH LBA-5; October sponsor topline and registry establish continuity.",
    limitations: "Conference evidence, open label, heterogeneous control regimens and short follow-up; little basis to extrapolate safety where prophylaxis and monitoring differ.",
    nextMilestone: "Peer-reviewed full report, mature OS and regulatory decisions for this use.",
    verification: "Detailed ASH oral and LBA-5 materials on 15 December; October topline superseded for current summary.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=695635",
    secondarySource: "https://clinicaltrials.gov/study/NCT06152575",
    indiaImpact: "No India authorization, availability, reimbursement or procurement verified for this specific indication. No extrapolation from separate later-line access.",
    cost: "Regimen-specific original-currency and INR cost not verified; no official India launch date announced for this use.",
    date: "15 December 2026"
  },
  {
    id: "japan-starglo-filing-dec26",
    title: "Chugai files glofitamab plus GemOx in Japan after prior therapy",
    short: "Japan STARGLO filing",
    category: "Regulatory filings",
    status: "conference",
    statusLabel: "Sponsor-confirmed Japan filing; not an approval",
    geography: "Japan decision pathway; global pivotal evidence",
    cancer: "Relapsed or refractory large B-cell lymphoma; pivotal DLBCL population",
    issue: "Chugai filed for Japanese authorization of glofitamab plus gemcitabine and oxaliplatin after at least one prior therapy.",
    organization: "Chugai and Roche",
    population: "STARGLO: 274 adults with relapsed or refractory DLBCL ineligible for autologous transplant. Japanese bridging cohort: 25 adults with DLBCL.",
    comparator: "Global randomized Phase III against rituximab plus GemOx; local GLOWING Phase II bridge was single-arm.",
    endpoint: "Overall survival primary in STARGLO; progression-free survival secondary.",
    effect: "Previously reported STARGLO updated OS 25.5 vs 12.9 months, HR 0.62 (95% CI 0.43-0.88); PFS 13.8 vs 3.6 months, HR 0.40 (0.28-0.57). These results are not new on the filing date.",
    safety: "Grade 3+ adverse events 78% vs 41%; serious adverse events 54% vs 17%; cytokine release syndrome in 44% in the glofitamab arm.",
    whyMatters: "A concrete Japanese filing advances an access decision and includes local bridge evidence alongside the pivotal trial.",
    whoAffected: "Previously treated Japanese patients and lymphoma centers; Japan's regulator will determine any authorized population.",
    decisionImpact: "Filing is not approval, coverage or launch; do not assume it changes current India access.",
    evidenceStrength: "Official Chugai disclosure for filing and trial registry for design.",
    limitations: "The filing is sponsor-confirmed. The small uncontrolled bridge cannot establish comparative efficacy in Japan.",
    nextMilestone: "Japanese regulatory outcome and approved label if granted; no official decision or India launch date announced.",
    verification: "15 December Chugai notice; STARGLO NCT04408638 and GLOWING jRCT2051250036.",
    source: "https://www.chugai-pharm.co.jp/english/news/detail/20261215153002_1313.html",
    secondarySource: "https://clinicaltrials.gov/study/NCT04408638",
    indiaImpact: "No India authorization, availability, reimbursement or procurement verified for this specific indication.",
    cost: "Regimen-specific original-currency and INR cost not verified; no official India launch date announced for this use.",
    date: "15 December 2026"
  },
  {
    id: "swog-s1602-bcg-jama-dec26",
    title: "Tokyo-172 meets BCG noninferiority margin; priming adds no benefit",
    short: "SWOG S1602 BCG strains",
    category: "Treatment supply and randomized evidence",
    status: "published",
    statusLabel: "Peer-reviewed Phase III; not an authorization or supply change",
    geography: "United States trial; Tokyo-172 supplied from Japan",
    cancer: "High-grade non-muscle-invasive bladder cancer",
    issue: "Alternative intravesical Tokyo-172 BCG and the effect of prior intradermal priming.",
    organization: "SWOG / NCI; Japan BCG Laboratories supplied Tokyo-172 and Merck supplied TICE",
    population: "1,000 randomized, 984 eligible; previously BCG-naive with high-grade disease.",
    comparator: "Randomized three-arm Phase III NCT03091660: TICE BCG, Tokyo-172 BCG, and Tokyo-172 with priming.",
    endpoint: "High-grade recurrence-free survival; noninferiority margin 1.34 for Tokyo versus TICE and superiority test for priming.",
    effect: "At median follow-up 4.6 years, Tokyo vs TICE HR 0.82 (95.8% CI 0.63-1.08); 5-year high-grade recurrence-free survival 64% vs 59%. Primed vs unprimed Tokyo HR 1.00 (95.8% CI 0.76-1.33). Noninferiority is not superiority.",
    safety: "Grade 3 or higher events 10.8% with Tokyo, 6.4% with TICE and 14.2% with priming.",
    whyMatters: "A second studied BCG strain could diversify bladder cancer supply if authorized and available; priming does not help.",
    whoAffected: "Patients with high-grade bladder cancer, urologists, regulators and procurement teams.",
    decisionImpact: "The journal report informs alternative-strain assessment but establishes neither new US authorization nor supply relief. No India interchangeability inferred.",
    evidenceStrength: "Peer-reviewed JAMA trial and SWOG investigator report; key results were presented earlier at ASCO.",
    limitations: "Open-label design and prespecified margin; trial does not establish bioequivalence, supply or local applicability to other strains.",
    nextMilestone: "Strain-specific regulator and procurement actions; no official launch date for a new use verified.",
    verification: "First full JAMA report dated 14 December US local date, exact posting hour not reported; included for peer-reviewed evidence, not first numerical disclosure.",
    source: "https://doi.org/10.1001/jama.2026.23329",
    secondarySource: "https://www.swog.org/news-events/news/2026/12/14/s1602-ids-second-bcg-strain-effective-bladder-cancer",
    indiaImpact: "India product-specific availability and procurement for this trial formulation not verified; no official India launch date announced.",
    cost: "Comparative acquisition/course price in original currency and INR not verified.",
    date: "14 December 2026"
  },
  {
    id: "pal-chw-pdac-dec26",
    title: "Pancreatic supportive-care pilot leaves its primary symptom benefit uncertain",
    short: "PAL-CHW-PDAC",
    category: "Supportive care and delivery",
    status: "published",
    statusLabel: "Peer-reviewed randomized pilot; primary outcome inconclusive",
    geography: "United States, single center",
    cancer: "Newly diagnosed pancreatic ductal adenocarcinoma",
    issue: "Community health worker-led navigation, education and digital symptom tracking integrated with stepped palliative care.",
    organization: "Loma Linda University Health and PAL-CHW-PDAC investigators; NCT07591571",
    population: "60 newly diagnosed patients and 59 family caregivers; 30 patients assigned per arm.",
    comparator: "Randomized pilot: six community-health-worker visits over 12 weeks versus attention-control education and scheduled check-ins.",
    endpoint: "Primary symptom burden; distress among secondary outcomes.",
    effect: "Adjusted symptom improvement difference 5.79 points (95% CI -0.65 to 12.21; p=0.08). Secondary distress difference -2.50 points (95% CI -3.62 to -1.37). No inference on tumor control or survival.",
    safety: "Detailed harms and longer outcomes not reported in the abstract.",
    whyMatters: "Tests whether community health workers can widen supportive-care delivery; the trial did not establish improvement in the primary outcome.",
    whoAffected: "Recently diagnosed patients, caregivers, palliative services and workforce planners.",
    decisionImpact: "Supports feasibility and a larger confirmatory study, not adoption on the basis of one secondary endpoint. No product approval applies.",
    evidenceStrength: "Peer-reviewed pilot in Cancer; the earlier preprint describes the same cohort, not replication.",
    limitations: "Small single-center trial, short follow-up, imprecision and multiple secondary outcomes.",
    nextMilestone: "Multicenter validation, implementation harms, equity and cost data; no readout announced.",
    verification: "15 December Cancer report; NCT07591571. Date is of peer review publication, not first release of cohort data.",
    source: "https://doi.org/10.1002/cncr.70717",
    secondarySource: "https://clinicaltrials.gov/study/NCT07591571",
    indiaImpact: "India implementation of this specific model not verified; commercial launch not applicable.",
    cost: "Implementation cost in original currency and INR not reported.",
    date: "15 December 2026"
  },
  {
    id: "tongue-ultrasound-rct-dec26",
    title: "Dutch tongue-surgery trial does not establish a margin benefit from ultrasound guidance",
    short: "Ultrasound-guided tongue resection",
    category: "Surgery and randomized evidence",
    status: "published",
    statusLabel: "Peer-reviewed randomized trial; inconclusive",
    geography: "Eight hospitals in the Netherlands",
    cancer: "Oral tongue squamous-cell carcinoma",
    issue: "Intraoperative ultrasound guidance for primary resection.",
    organization: "University Medical Center Utrecht and Dutch multicenter investigators",
    population: "148 patients randomized, 74 per arm.",
    comparator: "Ultrasound-guided resection versus conventional surgery.",
    endpoint: "Histological margin at least 5 mm; local adjuvant treatment also assessed.",
    effect: "Adequate margins in 44/74 vs 39/74; difference +6.8 percentage points (95% CI -9.0 to 22.1). Local adjuvant treatment 17/74 vs 26/74, difference -12.2 points (95% CI -26.1 to 2.5). Both intervals include no difference.",
    safety: "Detailed complications and patient-reported harms not reported in the accessible abstract.",
    whyMatters: "Better margins could reduce additional treatment, but this trial did not establish that benefit.",
    whoAffected: "Patients undergoing primary oral tongue surgery and head and neck teams.",
    decisionImpact: "Does not establish superiority or justify a new standard. No new regulatory decision applies.",
    evidenceStrength: "Peer-reviewed multicenter randomized trial, with substantial imprecision.",
    limitations: "Only 21 of 57 close ex-vivo ultrasound margins prompted re-resection; incomplete adherence limits interpretation. Long-term recurrence and survival not established.",
    nextMilestone: "Longer recurrence follow-up, harms and evaluation of protocol adherence.",
    verification: "Oral Oncology report electronically dated 14 December; exact posting hour not reported.",
    source: "https://doi.org/10.1016/j.oraloncology.2026.108235",
    secondarySource: "https://pubmed.ncbi.nlm.nih.gov/43186576/",
    indiaImpact: "India adoption of this protocol not verified; commercial launch not applicable to the surgical strategy.",
    cost: "Procedure or equipment costs in original currency and INR not reported.",
    date: "14 December 2026",
  },
  {
    id: "ecpc-ids-retraction-dec26",
    title: "Endometrial PET/CT research benchmark paper receives a retraction notice",
    short: "ECPC-IDS retraction notice",
    category: "Research integrity and imaging data",
    status: "negative",
    statusLabel: "Publisher retraction notice; reason not verified",
    geography: "Original investigators in China and Europe; international journal",
    cancer: "Endometrial cancer imaging research",
    issue: "Retraction notice for the 2024 ECPC-IDS dataset paper, a PET/CT segmentation and detection benchmark.",
    organization: "Computers in Biology and Medicine / Elsevier",
    population: "Not applicable to the notice; concerns a previously published imaging dataset.",
    comparator: "Not applicable.",
    endpoint: "Publication status; no new clinical endpoint.",
    effect: "Publisher notice and PubMed metadata identify the withdrawn paper; no comparative effect size applies.",
    safety: "Not applicable; no patient safety or device action established.",
    whyMatters: "Researchers should not treat the retracted paper as valid support for model performance, and should check downstream work relying on it.",
    whoAffected: "Imaging and AI researchers, systematic reviewers and teams assessing benchmark validity.",
    decisionImpact: "Flag the source as retracted in evidence reviews; this is not a device recall, regulatory finding or evidence of misconduct.",
    evidenceStrength: "Publisher DOI and PubMed confirm a retraction notice, not its rationale.",
    limitations: "Full rationale, underlying dataset disposition and effects on downstream work not verified.",
    nextMilestone: "Obtain the full notice and check repository status and published downstream corrections.",
    verification: "Notice electronically dated 14 December; exact public posting hour not reported; bibliographic record available 15 December.",
    source: "https://doi.org/10.1016/j.compbiomed.2026.112137",
    secondarySource: "https://pubmed.ncbi.nlm.nih.gov/43187330/",
    indiaImpact: "Not applicable to commercial availability or launch; relevant wherever the dataset is used.",
    cost: "Not applicable.",
    date: "14 December 2026",
  },
  {
    id: "cilta-outpatient-ash-2026",
    title: "Outpatient cilta-cel reduced early resource use at one center, but most patients were admitted",
    short: "Outpatient cilta-cel",
    category: "Care delivery and patient burden",
    status: "conference",
    statusLabel: "Conference-only retrospective cohort; center-specific cost analysis",
    geography: "City of Hope, California, United States",
    cancer: "Relapsed or refractory multiple myeloma",
    issue: "Outpatient initiation of ciltacabtagene autoleucel with structured follow-up.",
    organization: "Murali Janakiram and City of Hope investigators; cilta-cel from Janssen and Legend Biotech",
    population: "222 selected adults, median age 64; continuous caregiver support and residence or lodging close to the hospital required.",
    comparator: "Single-center retrospective cohort. Internal inpatient cost comparison was nonrandomized.",
    endpoint: "30-day admission, toxicities, nonrelapse mortality (NRM), and direct costs through day 14.",
    effect: "22.1% avoided admission during 30 days; 77.9% were admitted, with median stay 3 days. ICU-level care in 0.9%. NRM was 0% at day 30 and 0.7% at day 100 (95% CI 0.1-3.4) among patients with survival follow-up.",
    safety: "CRS in 73.9%; ICANS in 5.9% (0.9% grade 3+). Admissions commonly followed fever or immune complications.",
    whyMatters: "Separates outpatient initiation from avoidance of admission and puts caregiver and bed capacity into the decision.",
    whoAffected: "CAR-T patients, caregivers, hospital operations, and payers.",
    decisionImpact: "Could inform capacity planning where monitoring and rapid admission are feasible; does not justify broad outpatient adoption or a new product label.",
    evidenceStrength: "Official ASH abstract and same-day institutional summary.",
    limitations: "Selection, caregiver burden and differences between settings limit causal and economic interpretation.",
    nextMilestone: "Multicenter prospective evaluation with total episode, caregiver and travel costs.",
    verification: "14 December ASH abstract 968 and City of Hope release.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=683906",
    secondarySource: "https://www.cityofhope.org/about-city-of-hope/newsroom/more-than-1-in-5-patients-with-multiple-myeloma",
    indiaImpact: "India outpatient pathway availability and reimbursement not verified; no launch date applies to the care model.",
    cost: "Reported inpatient-to-outpatient direct cost ratio approximately 2.8 over days 1-14, excluding drug purchase. No absolute USD or INR reported; not an Indian cost estimate.",
    date: "14 December 2026"
  },
  {
    id: "mrg004a-nature-cancer-2026",
    title: "MRG004A shows limited single-arm activity in pancreatic cancer with substantial severe toxicity",
    short: "MRG004A tissue factor ADC",
    category: "Early clinical evidence and safety",
    status: "published",
    statusLabel: "Peer-reviewed Phase Ia/b; exploratory subgroup",
    geography: "Multicenter; China and United States",
    cancer: "Advanced solid tumors; pancreatic ductal adenocarcinoma (PDAC) expansion",
    issue: "Investigational tissue factor-directed antibody-drug conjugate MRG004A.",
    organization: "Shanghai Miracogen, a Lepu Biopharma subsidiary; trial investigators",
    population: "161 treated, including 89 pancreatic cancer patients in two dose cohorts.",
    comparator: "Open-label Phase Ia/b dose escalation and expansion; no randomized comparator.",
    endpoint: "Safety, tolerability and recommended dose; confirmed objective response and time-to-event outcomes secondary.",
    effect: "Pancreatic cohort confirmed ORR 15.4% (6/39; 95% CI 5.9-30.5) at selected dose and 6.0% (3/50; 1.3-16.6) at the other dose. Exploratory second-line subgroup n=10: ORR 20.0% (2.5-55.6), median PFS 5.8 months; no comparative benefit established.",
    safety: "Grade 3+ treatment-related AEs in 37.9% overall; ocular and cutaneous effects were mostly low grade.",
    whyMatters: "Quantifies the relatively sparse response and toxicity before any comparative pancreatic trial.",
    whoAffected: "Potential trial candidates with advanced PDAC and development teams.",
    decisionImpact: "Does not establish standard care, a treatment-selection threshold or an approval.",
    evidenceStrength: "Nature Cancer primary report and ClinicalTrials.gov design.",
    limitations: "Nonrandomized dose cohorts, small subgroup and wide CIs; no causal dose or survival comparison.",
    nextMilestone: "Results from randomized pancreatic study NCT07138846 and fuller organ-specific safety data.",
    verification: "14 December Nature Cancer publication; NCT04843709.",
    source: "https://www.nature.com/articles/s43018-026-01281-5",
    secondarySource: "https://clinicaltrials.gov/study/NCT04843709",
    indiaImpact: "India authorization and availability for this specific investigational use not verified; no official India launch date announced.",
    cost: "Official price in original currency and INR not verified.",
    date: "14 December 2026"
  },
  {
    id: "scope-plus-first-dose-2026",
    title: "SCOPE Plus starts randomized Phase III testing of a therapeutic melanoma vaccine",
    short: "SCOPE Plus",
    category: "Trial access and development",
    status: "conference",
    statusLabel: "Sponsor-confirmed trial milestone; no Phase III outcomes",
    geography: "First dose in Plymouth, United Kingdom; planned UK, Europe, US, Canada, Australia sites",
    cancer: "Previously untreated unresectable advanced melanoma in HLA-eligible patients",
    issue: "Inzitagene plasmivec (iSCIB1+) added to ipilimumab and nivolumab.",
    organization: "Scancell; first site University Hospitals Plymouth NHS Trust",
    population: "Approximately 550 planned; prespecified HLA eligibility. The sponsor reported that the first participant received treatment.",
    comparator: "Randomized double-blind Phase III; vaccine versus placebo, both with ipilimumab and nivolumab.",
    endpoint: "PFS primary; OS, response, safety and quality of life secondary.",
    effect: "Not applicable at first-dose milestone; no Phase III effect size or confidence interval reported.",
    safety: "No new Phase III safety findings were reported.",
    whyMatters: "A randomized study may determine whether the investigational add-on benefits a biomarker-defined population.",
    whoAffected: "Potentially eligible patients and trial sites; geographic and HLA restrictions limit who can enroll.",
    decisionImpact: "Relevant for referral where a site is open, not a treatment or regulatory recommendation.",
    evidenceStrength: "Official Scancell disclosure and trial registry; first dosing reported by sponsor.",
    limitations: "First dose does not establish efficacy, safety or that every planned site is recruiting.",
    nextMilestone: "Verify site activation and randomized PFS and safety results.",
    verification: "First dose announced 14 December; NCT07815574.",
    source: "https://rss.globenewswire.com/news-release/2026/12/14/3420425/0/en/scancell-announces-first-patient-dosed-for-global-phase-3-trial-of-lead-cancer-vaccine-inzitagene-plasmivec-in-advanced-melanoma.html",
    secondarySource: "https://clinicaltrials.gov/study/NCT07815574",
    indiaImpact: "No India site, authorization or commercial availability verified; no official India launch date announced.",
    cost: "Investigational product price in GBP and INR not applicable; participation costs not reported.",
    date: "14 December 2026"
  },
  {
    id: "neolipa-melanoma-dec26",
    title: "NeoLIPA reports pathological responses in a small, uncontrolled melanoma cohort",
    short: "NeoLIPA",
    category: "Neoadjuvant evidence",
    status: "conference",
    statusLabel: "ESMO IO oral slides; single-arm Phase II",
    geography: "Norway issuer; Scandinavian investigators",
    cancer: "High-risk resectable melanoma",
    issue: "Neoadjuvant ruxotemitide plus pembrolizumab.",
    organization: "Lytix Biopharma and investigator-led NeoLIPA study team",
    population: "27 screened, 25 treated for safety, 24 in the efficacy population, and 22 evaluable for pathology; two awaited surgery at cutoff.",
    comparator: "Open-label single-arm Phase II; no pembrolizumab-alone control.",
    endpoint: "Primary pathological complete response; secondary event-free survival and safety.",
    effect: "Unchanged pathological complete response 13/22 (59.1%; 95% CI 36.4-79.3) and major response 15/22 (68.2%; 45.1-86.1). Slides add estimated 12-month event-free survival 86.8% (95% CI 55.7-96.7) in the 24-patient efficacy population, at median follow-up 10.3 months.",
    safety: "Grade 3+ treatment-related events in 6/25 (24.0%); treatment-related serious events in 5/25 (20.0%). No treatment-related events delayed planned surgery. One death outside the safety window after separate CLL treatment was assessed as unrelated to study treatment.",
    whyMatters: "Tests neoadjuvant activity, but incremental benefit and durable outcomes are not known.",
    whoAffected: "Patients with high-risk operable melanoma and melanoma multidisciplinary teams.",
    decisionImpact: "Does not support replacing existing care or ranking against external studies; the combination remains investigational.",
    evidenceStrength: "Investigator oral slides attached to Oslo market disclosure; registry confirms trial design.",
    limitations: "Small selected evaluable cohort, short follow-up, and no concurrent comparator.",
    nextMilestone: "Randomized comparison and mature event-free survival; no readout announced.",
    verification: "15 December ESMO IO LBA2 slides; pathology headline first disclosed 14 December, not a new response analysis. NCT06651151.",
    source: "https://newsweb.oslobors.no/message/688995",
    secondarySource: "https://clinicaltrials.gov/study/NCT06651151",
    indiaImpact: "India authorization and availability for this specific investigational use not verified; no official India launch date announced.",
    cost: "Official price in original currency and INR not verified.",
    date: "15 December 2026"
  },
  {
    id: "sls009-tp53-dec26",
    title: "SLS009 preliminary AML signal is concentrated in a very small TP53 subgroup",
    short: "SLS009 randomized Group 4",
    category: "Early clinical evidence",
    status: "conference",
    statusLabel: "Sponsor-reported preliminary Phase II; subgroup and broader cohort shown separately",
    geography: "United States-led trial; sponsor disclosure",
    cancer: "Newly diagnosed acute myeloid leukemia, including TP53-mutated AML",
    issue: "Investigational SLS009 plus azacitidine and venetoclax.",
    organization: "SELLAS Life Sciences and Group 4 investigators",
    population: "39 evaluable overall (20 vs 19), including 19 with TP53-mutated disease (9 vs 10).",
    comparator: "Randomized Phase II cohort versus azacitidine plus venetoclax alone; distinct from the separate earlier-line/treatment-refractory reports.",
    endpoint: "Overall response and composite complete remission; survival not established.",
    effect: "TP53 subgroup ORR 8/9 (89%) vs 4/10 (40%); composite CR 6/9 (67%) vs 4/10 (40%). Overall evaluable cohort composite CR 12/20 (60%) vs 11/19 (58%). CIs not reported.",
    safety: "Detailed comparative graded safety data for the frontline cohort not verified in the release.",
    whyMatters: "The broad cohort result tempers interpretation of a large nominal effect in a small subgroup.",
    whoAffected: "Patients with newly diagnosed high-risk AML and those designing confirmatory trials.",
    decisionImpact: "Supports further evaluation in TP53-mutated AML, not efficacy across all AML or any approval.",
    evidenceStrength: "Sponsor-issued randomized cohort figures corroborated by secondary reporting; no peer-reviewed analysis verified.",
    limitations: "Very small subgroup, immature survival and incomplete harms; no confirmed treatment interaction or multiplicity-adjusted result verified.",
    nextMilestone: "Larger prospectively stratified analyses, safety data and mature survival.",
    verification: "14 December sponsor release; Group 4, distinct from ASH abstract 5155.",
    source: "https://www.globenewswire.com/news-release/2026/12/14/3420712/0/en/sellas-life-sciences-announces-positive-preliminary-phase-2-data-showing-sls009-in-combination-with-azacitidine-venetoclax-more-than-doubled-response-rate-in-newly-diagnosed-tp53-m.html",
    secondarySource: "https://www.nasdaq.com/articles/sellas-reports-positive-phase-2-data-sls009-tp53-mutated-aml",
    indiaImpact: "India authorization and availability for this specific investigational use not verified; no official India launch date announced.",
    cost: "Official price in original currency and INR not verified.",
    date: "14 December 2026"
  },
  {
    id: "perio-nelitolimod-dec26",
    title: "PERIO Phase I disclosures support further testing, not a survival claim",
    short: "PERIO regional delivery studies",
    category: "Early clinical evidence and delivery",
    status: "conference",
    statusLabel: "Sponsor webinar and SEC filing; uncontrolled Phase I cohorts",
    geography: "United States-led program; public US SEC filing",
    cancer: "Pancreatic cancer; parallel studies in primary liver tumors and uveal melanoma liver metastases",
    issue: "Investigational regionally delivered nelitolimod.",
    organization: "TriSalus Life Sciences and PERIO investigators",
    population: "PERIO-03 enrolled 12 with locally advanced or metastatic pancreatic cancer; PERIO-01 and PERIO-02 studied other populations separately.",
    comparator: "Uncontrolled Phase I cohorts; no randomized or contemporaneous standard-care comparator.",
    endpoint: "Safety and dose-limiting toxicity; disease control, progression-free and overall survival exploratory.",
    effect: "PERIO-03: 9/12 had stable disease as best response, median PFS 3.5 months (CI not reported), median OS 13.4 months (95% CI 8.0-17.1), including subsequent therapies. Parallel cohorts must not be pooled or ranked against each other.",
    safety: "PERIO-03 reported no dose-limiting toxicities; treatment-related events were grade 2 or lower.",
    whyMatters: "Separates regional-delivery feasibility from claims that the treatment prolongs survival.",
    whoAffected: "Pancreatic and liver tumor trial candidates and teams developing regional treatments.",
    decisionImpact: "Informs follow-up trial design; no efficacy-based practice change. Device status does not establish drug approval.",
    evidenceStrength: "Public sponsor presentation filed as an SEC exhibit; not an independently assessed efficacy result.",
    limitations: "Small, uncontrolled cohorts, heterogeneous disease and subsequent therapies; incomplete survival follow-up beyond year one in PERIO-03.",
    nextMilestone: "Controlled studies, prespecified efficacy analyses and mature safety and survival follow-up.",
    verification: "14 December public sponsor webcast at 15:00 EST and same-day SEC Form 8-K.",
    source: "https://www.sec.gov/Archives/edgar/data/1826667/000162828026078900/perio_webinarxpresentati.htm",
    secondarySource: "https://investors.trisaluslifesci.com/news-events/events-presentations",
    indiaImpact: "India authorization and availability for this regimen not verified; no official India launch date announced.",
    cost: "No verified regimen price in original currency or INR.",
    date: "14 December 2026"
  },
  {
    id: "hovon150-idh1-ash-2026",
    title: "HOVON150 meets event-free survival endpoint in intensively treated IDH1-mutated disease",
    short: "HOVON150 IDH1",
    category: "Phase III randomized evidence",
    status: "conference",
    statusLabel: "ASH interim Phase III; overall survival not established",
    geography: "Europe and Australia; ASH, United States",
    cancer: "Newly diagnosed IDH1-mutated AML or MDS with excess blasts-2",
    issue: "Ivosidenib added to intensive therapy and continued per protocol.",
    organization: "HOVON and AML Study Group; Servier supports the ivosidenib program",
    population: "487 randomized; 95% AML, 5% MDS-EB2; median age 61. Eligible for intensive chemotherapy; FLT3 wild type.",
    comparator: "Randomized, double-blind Phase III versus placebo, with the same intensive backbone and protocol-directed consolidation and maintenance.",
    endpoint: "Event-free survival (EFS) primary; remission and safety secondary.",
    effect: "At 24.4 months' median follow-up, EFS not reached versus 10.8 months (95% CI 9.3-13.3); HR 0.32 (0.22-0.48). Two-year EFS 74% versus 35%.",
    safety: "Serious AEs 62% vs 51%; grade 3+ QTcF prolongation 12% vs 7%; grade 2+ differentiation syndrome 7% in both arms.",
    whyMatters: "Tests targeted therapy in fit adults, a different setting from less intensive treatment.",
    whoAffected: "Patients eligible for intensive therapy with confirmed IDH1 mutation and treating AML teams.",
    decisionImpact: "Supports testing and regulatory evaluation. Do not extrapolate to IDH2-mutated disease or infer authorization for this intensive regimen.",
    evidenceStrength: "Official ASH abstract and independently reported congress results.",
    limitations: "Interim EFS, limited MDS subgroup, and heterogeneous consolidation; no established OS advantage.",
    nextMilestone: "Peer-reviewed report, mature OS and jurisdiction-specific label decisions.",
    verification: "13 December 07:00 CST embargo release; ASH abstract 1; EU CT 2022-502832-37-00.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=695078",
    secondarySource: "https://www.hematology.org/News-and-Media/Press-Releases/2026/Adding-Ivosidenib-to-Acute-Myeloid-Leukemia-Treatment-Markedly-Improves-Outcomes",
    indiaImpact: "India authorization and availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen and care costs in original currency and INR not verified.",
    date: "13 December 2026"
  },
  {
    id: "adage-colon-toxicity-2026",
    title: "ADAGE quantifies excess severe toxicity from adjuvant oxaliplatin in selected older adults",
    short: "ADAGE toxicity analysis",
    category: "Geriatric oncology and safety",
    status: "published",
    statusLabel: "Peer-reviewed randomized-trial safety analysis; efficacy not reported here",
    geography: "France and Belgium",
    cancer: "Resected stage III colon adenocarcinoma",
    issue: "Six months of adjuvant fluoropyrimidine plus oxaliplatin.",
    organization: "Thomas Aparicio and PRODIGE 34 / FFCD 1402 investigators",
    population: "757 fit patients older than 70 in the reported safety analysis; median age 77.",
    comparator: "Randomized Phase III comparison of an oxaliplatin-containing regimen versus fluoropyrimidine alone in the fit group.",
    endpoint: "Grade 3-5 toxicity and delivered dose intensity; this is not the DFS analysis.",
    effect: "Grade 3-5 toxicity 58.4% versus 27.9%; adjusted OR 3.79 (95% CI 2.76-5.21). Bolus 5-FU dose intensity 59.9% versus 81.2%.",
    safety: "Substantially more severe toxicity with oxaliplatin in this analysis. A standalone benefit-harm judgment cannot be made without efficacy and detailed harms.",
    whyMatters: "Provides an absolute estimate for conversations about trade-offs in older adults.",
    whoAffected: "Fit adults over 70 after resection, caregivers and geriatric oncology teams.",
    decisionImpact: "Supports individualized discussion of treatment burden; it does not establish safe oxaliplatin omission.",
    evidenceStrength: "Peer-reviewed toxicity analysis, corroborated by trial registry and published abstract.",
    limitations: "Selected fit cohort; the report does not supply a new survival effect or establish applicability to frail patients.",
    nextMilestone: "Disease-free and overall survival, detailed toxicity and functional outcomes.",
    verification: "12 December online in Digestive and Liver Disease; PMID 43180367; NCT02355379.",
    source: "https://pubmed.ncbi.nlm.nih.gov/43180367/",
    secondarySource: "https://www.lifescience.net/publications/2351192/tolerance-analysis-of-adjuvant-chemotherapy-in-old/",
    indiaImpact: "No India practice, coverage or product launch change identified from the report.",
    cost: "Official regimen and care costs in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "fmt-gvhd-ash-2026",
    title: "Donor microbiota study meets phase II screening threshold for severe acute GVHD",
    short: "FMT and acute GVHD",
    category: "Transplant supportive care",
    status: "conference",
    statusLabel: "Randomized Phase II signal; confidence interval includes no effect",
    geography: "Fred Hutch Cancer Center, United States",
    cancer: "Allogeneic stem-cell transplant recipients with hematologic diseases",
    issue: "Investigational donor microbiota capsules after allogeneic transplantation.",
    organization: "Fred Hutch Cancer Center and transplant investigators",
    population: "137 adult allogeneic transplant recipients randomized (68 vs 69).",
    comparator: "Single-center double-blind randomized Phase II versus placebo, alongside usual GVHD prophylaxis.",
    endpoint: "Grade III-IV acute graft-versus-host disease by day 180.",
    effect: "7.6% versus 14.5%; common OR 0.46 (95% CI 0.15-1.43); one-sided P=.086 met prespecified alpha .15, not a conventional confirmatory threshold.",
    safety: "Grade 3+ AEs in 9 versus 16 patients; none more than possibly treatment-related. Nonrelapse mortality benefit not established.",
    whyMatters: "Examines prevention of a serious transplant complication beyond the anti-cancer regimen itself.",
    whoAffected: "Allogeneic transplant recipients and transplant and infectious-disease teams.",
    decisionImpact: "Supports a larger confirmatory study, not routine use or a finding of lower mortality.",
    evidenceStrength: "Official ASH abstract and independent organizer and institution coverage.",
    limitations: "Single center, few events, wide CI, permissive screening threshold; separate infection safety and efficacy need confirmation.",
    nextMilestone: "Multicenter confirmatory trial and longer infection and mortality follow-up.",
    verification: "13 December 07:00 CST embargo; ASH abstract 569.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=688434",
    secondarySource: "https://www.fredhutch.org/en/news/releases/2026/12/fecal-microbiota-transplant-prevent-gvhd-ASH.html",
    indiaImpact: "India authorization and availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen and care costs in original currency and INR not verified.",
    date: "13 December 2026"
  },
  {
    id: "dual-car-b-all-ash-2026",
    title: "Dual CAR-T co-infusion shows salvage activity after prior CD19 CAR-T in B-ALL",
    short: "CD19/CD22 CAR-T co-infusion",
    category: "Cell therapy and safety",
    status: "conference",
    statusLabel: "Phase I/II single-arm cohorts; investigational co-infusion",
    geography: "Philadelphia, United States; ASH, New Orleans",
    cancer: "Relapsed or refractory pediatric and young adult B-cell acute lymphoblastic leukemia",
    issue: "Co-administered investigational CD22 and humanized CD19 CAR-T products.",
    organization: "Children's Hospital of Philadelphia and collaborating investigators",
    population: "46 evaluable children and young adults; 35 previously treated with CD19 CAR-T and 11 CAR-naive.",
    comparator: "Phase I/II with nonrandomized cohorts; no contemporaneous standard-care control.",
    endpoint: "Day-28 MRD-negative complete remission; relapse-free survival (RFS), OS and immune toxicity.",
    effect: "MRD-negative remission 31/35 (89%) after prior CAR-T and 11/11 without prior CAR-T. In retreatment cohort, two-year RFS 54% (95% CI 38-78) and OS 69% (53-90%).",
    safety: "CRS in 65%; one grade 3 ICANS. Severe immune effector cell-associated hemophagocytic syndrome occurred at the initial dose level, with none grade 3+ reported in the later 19-patient cohort.",
    whyMatters: "Explores salvage in a population with few options after failure of prior cellular therapy.",
    whoAffected: "Highly refractory children and young adults, families and cellular-therapy centers.",
    decisionImpact: "Supports trial referral and toxicity planning; no licensed co-infusion or comparative superiority inferred.",
    evidenceStrength: "Official ASH abstract and press release.",
    limitations: "Single arm, small cohorts, and changes over time; cannot compare cohort outcomes as randomized effects.",
    nextMilestone: "Longer follow-up, larger multi-center evidence and standardized toxicity characterization.",
    verification: "13 December 07:00 CST embargo release; ASH abstract 559.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=692112",
    secondarySource: "https://www.hematology.org/News-and-Media/Press-Releases/2026/Co-Infusing-Two-CAR-T-Cell-Therapies-Shows-Promise-for-Hard-to-Treat-B-ALL",
    indiaImpact: "India authorization and availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen and care costs in original currency and INR not verified.",
    date: "13 December 2026"
  },
  {
    id: "viceroy-flt3-ash-2026",
    title: "VICEROY reports responses but substantial myelosuppression in unfit FLT3-mutated AML",
    short: "VICEROY",
    category: "Early clinical evidence",
    status: "conference",
    statusLabel: "Phase I/II pooled dose cohort; no randomized efficacy comparator",
    geography: "Multicenter trial; ASH, United States",
    cancer: "Newly diagnosed FLT3-mutated AML, ineligible for intensive induction",
    issue: "Gilteritinib plus azacitidine and venetoclax.",
    organization: "Astellas and VICEROY investigators",
    population: "54 in pooled Phase I/II cohort; median age 74.",
    comparator: "Open-label dose study and expansion; no contemporaneous azacitidine/venetoclax-only control.",
    endpoint: "Complete remission (CR), response duration, safety and exploratory OS.",
    effect: "CR 51.9% (95% CI 40.3-68.9) by FDA criteria; composite CR 75.9% (66.9-90.2%). Median OS 26.4 months (17.0 to not estimable), single-arm estimate.",
    safety: "Grade 3+ AEs in 94.4%; decreased neutrophil counts in 48.1%; 30-day and 60-day mortality 3.7% and 7.4%.",
    whyMatters: "Tests a first-line strategy for patients unable to tolerate conventional induction.",
    whoAffected: "Older and medically unfit patients with confirmed FLT3 mutations.",
    decisionImpact: "These data do not establish additive benefit or a new indication for the triplet.",
    evidenceStrength: "Official ASH abstract and press release.",
    limitations: "Dose cohorts pooled; follow-up differs by phase and transplantation after response may affect OS.",
    nextMilestone: "Randomized comparative evidence, longer follow-up and toxicity data.",
    verification: "13 December 07:00 CST embargo release; ASH abstract 901; NCT05520567.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=690904",
    secondarySource: "https://www.hematology.org/News-and-Media/Press-Releases/2026/Adding-Gilteritinib-to-Initial-Treatment-for-AML-Shows-Promise",
    indiaImpact: "India authorization and availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen and care costs in original currency and INR not verified.",
    date: "13 December 2026"
  },
  {
    id: "bleximenib-camelot1-ash-2026",
    title: "Bleximenib shows interim remissions in molecularly selected relapsed AML",
    short: "cAMeLot-1 bleximenib",
    category: "Early clinical evidence",
    status: "conference",
    statusLabel: "Nonrandomized Phase II interim analysis; investigational",
    geography: "Multicenter program; ASH, United States",
    cancer: "Relapsed or refractory AML with KMT2A rearrangement or NPM1 mutation",
    issue: "Bleximenib monotherapy.",
    organization: "Johnson & Johnson and cAMeLot-1 investigators",
    population: "146 in safety population; 43 KMT2A-rearranged and 57 NPM1-mutated patients efficacy-evaluable in the release; median two prior lines.",
    comparator: "Open-label, nonrandomized Phase II cohorts with no concurrent comparator.",
    endpoint: "Independent-review complete remission or complete remission with partial blood-count recovery (CR/CRh).",
    effect: "CR/CRh 51.2% (95% CI 35.5-66.7) in KMT2A-rearranged and 40.4% (27.6-54.2) in NPM1-mutated patients. Median response duration 5.62 months (2.83 to not estimable) and 9.23 months (2.89 to not estimable), respectively.",
    safety: "Approximately 7% had grade 3-4 differentiation syndrome; no fatal differentiation syndrome reported. Cytopenias were common; one grade 3 QTc prolongation event was reported.",
    whyMatters: "Potential salvage option after prior therapies, including venetoclax in many patients.",
    whoAffected: "Adults with targeted genomic changes and relapsed or refractory disease.",
    decisionImpact: "Supports further study; does not establish a survival advantage, comparative efficacy or approval.",
    evidenceStrength: "Sponsor results and official ASH abstract.",
    limitations: "Molecular cohorts are not randomized against each other and follow-up is limited.",
    nextMilestone: "Full peer-reviewed results, response durability and any regulator decision.",
    verification: "13 December ASH abstract 661; NCT04811560.",
    source: "https://www.jnj.com/media-center/press-releases/johnson-johnson-reports-strong-remission-rates-in-relapsed-or-refractory-acute-myeloid-leukemia-with-bleximenib-an-investigational-menin-inhibitor",
    secondarySource: "https://onlineprogram.hematology.org/paper-details.aspx?pid=682717",
    indiaImpact: "India authorization and availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen and care costs in original currency and INR not verified.",
    date: "13 December 2026"
  },
  {
    id: "iskia-mrd-ash-2026",
    title: "IsKia follow-up suggests deeper sustained MRD negativity; survival remains unproven",
    short: "IsKia sustained MRD",
    category: "Biomarkers and treatment follow-up",
    status: "conference",
    statusLabel: "Randomized parent Phase III; selected per-protocol two-year analysis",
    geography: "European investigators; ASH, United States",
    cancer: "Transplant-eligible newly diagnosed multiple myeloma",
    issue: "Isatuximab plus carfilzomib, lenalidomide and dexamethasone (Isa-KRd).",
    organization: "Francesca Gay, Mattia D'Agostino and IsKia investigators",
    population: "302 randomized transplant-eligible adults younger than 70; two-year per-protocol analysis included 98 Isa-KRd and 114 KRd patients with evaluable repeat samples.",
    comparator: "Randomized parent Phase III versus KRd. Sustained two-year analysis conditioned on evaluable samples.",
    endpoint: "Sustained measurable residual disease (MRD) negativity; PFS immature.",
    effect: "At 10^-6 sensitivity, two-year sustained MRD negativity 67% vs 50% (OR 2.13, P=.010); at 10^-5, 78% vs 64% (OR 1.98, P=.032). CIs not verified in the public results summary.",
    safety: "Comparative graded toxicity not reported in this follow-up summary.",
    whyMatters: "Shows persistence of a biological response measure without proving patient survival or quality-of-life benefit.",
    whoAffected: "Transplant-eligible myeloma patients and laboratory and treatment teams.",
    decisionImpact: "Do not assume a survival advantage, label change or validity of MRD-directed stopping.",
    evidenceStrength: "Conference follow-up and trial registry.",
    limitations: "Selected repeat-sample analysis with incomplete collection; not a full intention-to-treat survival analysis.",
    nextMilestone: "Longer systematic MRD collection and mature PFS/OS.",
    verification: "13 December ASH abstract 627; NCT04483739.",
    source: "https://www.cancernetwork.com/view/isatuximab-krd-deepens-sustained-mrd-negativity-in-newly-diagnosed-myeloma",
    secondarySource: "https://clinicaltrials.gov/study/NCT04483739",
    indiaImpact: "India authorization and availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen and care costs in original currency and INR not verified.",
    date: "13 December 2026"
  },
  {
    id: "cart-second-primary-ash-2026",
    title: "Multicenter CAR-T cohort characterizes second primary malignancies",
    short: "Second cancers after CAR-T",
    category: "Survivorship and safety",
    status: "conference",
    statusLabel: "Conference-only retrospective cohort; no attribution of excess risk",
    geography: "Switzerland and Germany; ASH, United States",
    cancer: "Hematologic malignancies treated with CAR-T; subsequent solid and hematologic cancers",
    issue: "Long-term surveillance after commercial CD19- or BCMA-directed CAR-T.",
    organization: "Inna Shaforostova and investigators at Bern, Muenster and Goettingen",
    population: "648 treated adults at three centers; median of three prior treatment lines, with prior radiation and transplant common.",
    comparator: "Retrospective competing-risk analysis; no non-CAR-T comparator.",
    endpoint: "Cumulative incidence and spectrum of second primary malignancies.",
    effect: "36/648 (5.6%) developed second cancers; estimated five-year competing-risk cumulative incidence 12% (95% CI 8-17), after a median follow-up of 37 months.",
    safety: "11 hematologic second malignancies (8 MDS and 3 AML). No T-cell lymphoma observed in this cohort; this does not negate existing warnings.",
    whyMatters: "Characterizes survivorship needs after intensive treatment.",
    whoAffected: "CAR-T survivors, treating centers and follow-up programs.",
    decisionImpact: "Supports structured follow-up, not a product-specific risk estimate, regulatory change or proof that CAR-T caused these cancers.",
    evidenceStrength: "Official ASH poster; existing FDA safety communication is context, not confirmation of this cohort's incidence.",
    limitations: "No non-CAR-T comparator; prior therapy, immune status and surveillance may confound estimates. Five-year estimate is beyond median follow-up.",
    nextMilestone: "Matched or registry-linked analyses with longer follow-up and causality investigation.",
    verification: "13 December ASH poster 4478, session opened at 18:00 CST before cutoff.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=683440",
    secondarySource: "https://www.cancer.gov/news-events/cancer-currents-blog/2024/car-t-cell-therapy-second-cancers",
    indiaImpact: "No India-specific incidence or access change verified; launch not applicable.",
    cost: "Monitoring and treatment costs in original currency and INR not reported.",
    date: "13 December 2026"
  },
  {
    id: "aquila-final-ash-2026",
    title: "Final AQUILA follow-up reports a seven-year survival benefit in high-risk smoldering myeloma",
    short: "AQUILA final follow-up",
    category: "Phase III randomized evidence",
    status: "conference",
    statusLabel: "Final randomized Phase III follow-up; conference-only update",
    geography: "International trial; ASH, United States",
    date: "12 December 2026",
    cancer: "High-risk smoldering multiple myeloma",
    issue: "Fixed-duration subcutaneous daratumumab monotherapy.",
    organization: "Johnson & Johnson; AQUILA investigators",
    population: "390 adults with high-risk smoldering myeloma by trial-specific criteria based on IMWG 2014 disease definition and specified risk factors.",
    comparator: "Randomized open-label Phase III versus active monitoring.",
    endpoint: "Progression to active myeloma or death (PFS); overall survival (OS) secondary.",
    effect: "At 88.8 months median follow-up, median PFS 82.5 versus 34.9 months; HR 0.48 (95% CI 0.36-0.63). Seven-year OS 87.8% versus 78.7%; HR 0.52 (0.32-0.87).",
    safety: "No new safety concern reported. Second primary malignancies 9.8% versus 11.7%; the follow-up abstract did not report new comparative graded rates.",
    whyMatters: "Adds long-term survival information to the decision of when to treat a high-risk precursor condition.",
    whoAffected: "Adults meeting the trial's high-risk criteria and hematology teams.",
    decisionImpact: "Informs discussions around active monitoring versus fixed-duration treatment; the existing U.S. approval is not a new action and does not cover lower-risk disease.",
    evidenceStrength: "Official ASH abstract, corroborated by independent congress reporting.",
    limitations: "Open-label; risk definitions affect applicability, and the comparator was monitoring rather than another active intervention.",
    nextMilestone: "Peer-reviewed final follow-up and assessment under current risk definitions and local coverage.",
    verification: "12 December ASH abstract 112; NCT03301220.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=693937",
    secondarySource: "https://www.onclive.com/view/daratumumab-improves-os-in-high-risk-smoldering-myeloma-in-final-aquila-analysis",
    indiaImpact: "No verified India indication or commercial access change for this specific use; no official India launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified."
  },
  {
    id: "immune-financial-burden-ash-2026",
    title: "Financial hardship often persists after starting CAR-T or bispecific therapy",
    short: "Financial and time burden",
    category: "Care delivery and patient burden",
    status: "conference",
    statusLabel: "Prospective observational conference study",
    geography: "City of Hope, United States",
    cancer: "Lymphoma and multiple myeloma",
    issue: "Patient-reported financial hardship and weekly health care contact during CAR-T or bispecific therapy.",
    organization: "Swetha Thiruvengadam and City of Hope",
    population: "Patients initiating CAR-T or bispecific antibodies; denominator not verified in the institution summary.",
    comparator: "Prospective observational study; no randomized comparator or causal comparison of modalities.",
    endpoint: "Financial toxicity and time spent in health care contact up to six months.",
    effect: "39% reported financial toxicity at baseline; 32% of those reported resolution by six months. Of those without baseline toxicity, 26% developed it during follow-up. Time in care rose from about three days/week at baseline to over five in week one. Confidence intervals not reported in the release.",
    safety: "No intervention adverse-event assessment; financial toxicity was associated with distress and poorer reported quality of life.",
    whyMatters: "Captures barriers not measured by drug price or clinical endpoints.",
    whoAffected: "Patients and caregivers beginning intensive immunotherapy, social work and care-navigation teams.",
    decisionImpact: "Consider early financial screening and navigation; the study did not test whether those services reduce hardship.",
    evidenceStrength: "Official research institution release and ASH program; presenter interview corroborated baseline estimate.",
    limitations: "Single-center observational evidence; no causal inference between therapies and limited transferability outside the U.S.",
    nextMilestone: "Full cohort and attrition reporting, plus prospective tests of navigation and patient cost measurement.",
    verification: "12 December ASH abstract 309; institution release in the review window.",
    source: "https://www.cityofhope.org/about-city-of-hope/newsroom/nearly-40-of-patients-initiating-car-t-cell-therapy",
    secondarySource: "https://onlineprogram.hematology.org/session-details.aspx?sid=118930",
    indiaImpact: "India-specific estimates and coverage not verified; product launch is not applicable.",
    cost: "Survey-based burden, not a USD or INR price estimate.",
    date: "12 December 2026"
  },
  {
    id: "tmli-aml-ash-2026",
    title: "Targeted marrow and lymphoid irradiation meets a Phase II transplant benchmark in AML",
    short: "TMLI with post-transplant cyclophosphamide",
    category: "Radiotherapy and transplantation",
    status: "conference",
    statusLabel: "Conference-only Phase II; no randomized conditioning comparator",
    geography: "City of Hope, United States",
    cancer: "Acute myeloid leukemia in first or second remission",
    issue: "Total marrow and lymphoid irradiation with post-transplant cyclophosphamide-based graft-versus-host disease (GVHD) prophylaxis.",
    organization: "Anthony Stein, Jeffrey Wong and City of Hope",
    population: "55 adults with AML in first or second remission undergoing allogeneic transplant.",
    comparator: "Single-arm Phase II; not a randomized comparison against conventional conditioning.",
    endpoint: "One-year GVHD-free, relapse-free survival.",
    effect: "71% alive without relapse or GVHD per the institutional report; prespecified endpoint met; CI not verified in the public summary.",
    safety: "No nonrelapse mortality through two years reported; this does not rule out rare harms. Detailed graded toxicity not verified.",
    whyMatters: "Examines organ-sparing conditioning and transplant outcomes in a setting where treatment burden matters.",
    whoAffected: "AML transplant candidates and radiation/transplant services.",
    decisionImpact: "Justifies comparative study and feasibility review; no standard-of-care or regulatory change inferred.",
    evidenceStrength: "Institutional results release and official ASH program, conference only.",
    limitations: "Selected single-arm cohort, no concurrent comparator, specialist delivery requirements.",
    nextMilestone: "Full analysis, late toxicity and comparative conditioning trials.",
    verification: "12 December ASH abstract 291.",
    source: "https://www.cityofhope.org/about-city-of-hope/newsroom/nearly-40-of-patients-initiating-car-t-cell-therapy",
    secondarySource: "https://onlineprogram.hematology.org/session-details.aspx?sid=118983",
    indiaImpact: "Indian availability of this specific investigational conditioning pathway not verified; launch date not applicable.",
    cost: "Procedure cost in USD and INR not reported.",
    date: "12 December 2026"
  },
  {
    id: "perseus-mrd-ash-2026",
    title: "PERSEUS follow-up reports long PFS and protocol-guided daratumumab stopping",
    short: "PERSEUS long-term",
    category: "Treatment duration and monitoring",
    status: "conference",
    statusLabel: "Randomized backbone comparison; stopping analysis not randomized",
    geography: "International trial; ASH, United States",
    cancer: "Transplant-eligible newly diagnosed multiple myeloma",
    issue: "Daratumumab-based induction, consolidation and response-adapted maintenance.",
    organization: "Johnson & Johnson; PERSEUS investigators",
    population: "709 randomized; 322 began daratumumab/lenalidomide maintenance in the experimental arm.",
    comparator: "Phase III with D-VRd and daratumumab/lenalidomide versus VRd and lenalidomide; no randomization of stopping versus continuation.",
    endpoint: "Long-term PFS, sustained MRD negativity and treatment restart.",
    effect: "Six-year PFS 81.1% versus 56.1%; HR 0.35 (95% CI 0.26-0.46). Per protocol 236/322 stopped daratumumab after sustained deep response and at least 24 months maintenance; 29/236 restarted and 10/236 had progressed at cutoff.",
    safety: "No new safety signal reported at 81.3 months median follow-up; stopping-specific harms not established by a randomized comparison.",
    whyMatters: "May inform trials of reducing maintenance burden and the resources needed for serial MRD checks.",
    whoAffected: "Transplant-eligible patients achieving sustained MRD-negative complete response.",
    decisionImpact: "Do not infer routine stopping is equivalent to continued daratumumab or apply the protocol without appropriate surveillance.",
    evidenceStrength: "Official ASH abstract and sponsor update of the randomized trial.",
    limitations: "Stopping analysis is selected and nonrandomized; trial backbone comparison does not isolate the effect of stopping.",
    nextMilestone: "Prospective validation of stopping and restarting strategies; local availability of MRD testing.",
    verification: "12 December ASH abstract 111; NCT03710603.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=688050",
    secondarySource: "https://clinicaltrials.gov/study/NCT03710603",
    indiaImpact: "India authorization for this specific maintenance/cessation strategy not verified; no India launch date announced.",
    cost: "Comparative maintenance and serial MRD costs in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "mangrove-ash-2026",
    title: "MANGROVE improves first-line progression-free survival in mantle cell lymphoma",
    short: "MANGROVE",
    category: "Phase III randomized evidence",
    status: "conference",
    statusLabel: "Phase III; ASH embargo release; overall survival immature",
    geography: "22 countries; ASH, United States",
    cancer: "Previously untreated mantle cell lymphoma",
    issue: "Zanubrutinib plus rituximab followed by zanubrutinib.",
    organization: "BeOne Medicines and MANGROVE investigators",
    population: "510 previously untreated adults ineligible for transplant; median age 74.",
    comparator: "Randomized Phase III versus bendamustine/rituximab followed by observation.",
    endpoint: "Independent-review progression-free survival (PFS); overall survival (OS) immature.",
    effect: "Median PFS not reached (95% CI 56.5 months to not estimable) versus 39.2 months (33.5-55.7); HR 0.57 (0.43-0.76). Four-year PFS 62.4% versus 46.2%.",
    safety: "Across full follow-up, grade 3+ AEs 75.0% vs 73.6%; fatal AEs irrespective of causality 9.0% vs 8.8%. Treatment duration was substantially longer with zanubrutinib.",
    whyMatters: "Supports evaluation of a noncytotoxic frontline regimen in older or transplant-ineligible patients.",
    whoAffected: "Adults with untreated MCL and their care teams.",
    decisionImpact: "Results support jurisdiction-specific review; do not assume a new indication or compare with untested regimens.",
    evidenceStrength: "ASH abstract and official press summary; detailed data became public before oral presentation.",
    limitations: "Comparison is between whole strategies, including unequal maintenance exposure. OS is not mature.",
    nextMilestone: "Peer-reviewed full analysis, longer OS and regulator decisions.",
    verification: "12 December 07:00 CST embargo release; abstract 6; NCT04002297.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=695083",
    secondarySource: "https://www.hematology.org/News-and-Media/Press-Releases/2026/Chemotherapy-Free-Regimen-Outperforms-Standard-First-line-Chemotherapy-for-Mantle-Cell-Lymphoma",
    indiaImpact: "India authorization and commercial availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "epcore-dlbcl4-ash-2026",
    title: "EPCORE DLBCL-4 improves PFS with epcoritamab plus lenalidomide",
    short: "EPCORE DLBCL-4",
    category: "Phase III randomized evidence",
    status: "conference",
    statusLabel: "Phase III; ASH embargo release; no established OS benefit",
    geography: "28 countries; ASH, United States",
    cancer: "Relapsed or refractory diffuse large B-cell lymphoma",
    issue: "Epcoritamab plus lenalidomide.",
    organization: "Genmab and AbbVie; EPCORE investigators",
    population: "339 adults after at least one prior line, ineligible for or unable to receive autologous transplant or CAR-T.",
    comparator: "Randomized Phase III versus rituximab/gemcitabine/oxaliplatin (R-GemOx).",
    endpoint: "Independent-review PFS; complete response and OS secondary.",
    effect: "Median PFS 16.5 months (95% CI 5.7 to not estimable) versus 3.4 months (2.1-3.7); HR 0.40 (0.30-0.55). Complete response 51.4% vs 28.3%.",
    safety: "Grade 3-4 AEs 89.0% vs 74.4%; grade 3-4 infections 28.9% vs 9.4%; grade 5 AEs excluding progression as an AE 6.9% vs 2.5%. CRS 54.3% with experimental therapy (4.6% grade 3-4).",
    whyMatters: "Defines a potential nonchemotherapy option and a substantial infection burden.",
    whoAffected: "Relapsed patients unable to receive transplant or CAR-T.",
    decisionImpact: "Supports evaluation of the combination with supportive-care planning; no new approval inferred.",
    evidenceStrength: "Official ASH abstract and press summary.",
    limitations: "Median follow-up 10.1 months; extended OS follow-up needed. No comparison with other novel regimens.",
    nextMilestone: "Peer-reviewed results, mature OS and jurisdiction-specific decision.",
    verification: "12 December 07:00 CST embargo release; abstract 919; NCT06508658.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=684776",
    secondarySource: "https://www.hematology.org/News-and-Media/Press-Releases/2026/Epcoritamab-Plus-Lenalidomide-Found-Superior-to-Standard-Chemoimmunotherapy-for-DLBCL",
    indiaImpact: "India authorization and commercial availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "lotis5-ash-2026",
    title: "LOTIS-5 improves PFS but shows no significant overall survival difference",
    short: "LOTIS-5",
    category: "Phase III randomized evidence",
    status: "conference",
    statusLabel: "Phase III; positive PFS, neutral OS and safety-window caveat",
    geography: "Global trial; ASH, United States",
    cancer: "Relapsed or refractory diffuse large B-cell lymphoma",
    issue: "Loncastuximab tesirine plus rituximab.",
    organization: "ADC Therapeutics; LOTIS-5 investigators",
    population: "420 patients not eligible for autologous transplant after at least one prior line; median age 72.",
    comparator: "Open-label randomized Phase III versus R-GemOx.",
    endpoint: "Independent-review PFS; OS and safety secondary.",
    effect: "Median PFS 6.14 vs 4.73 months; HR 0.73 (95% CI 0.57-0.92). Median OS 12.19 vs 12.16 months; HR 0.96 (0.75-1.23).",
    safety: "Protocol 105-day window: grade 3+ AEs 74.0% vs 76.1%; grade 5 events 13.2% vs 4.6%. With a 30-day window grade 5 events were 1.5% vs 3.0%; safety follow-up differed between arms. These are not treatment-attributed death rates.",
    whyMatters: "Separates disease control from survival and exposes an important safety ascertainment issue.",
    whoAffected: "Relapsed lymphoma patients ineligible for transplant, particularly older adults.",
    decisionImpact: "Do not infer OS gain, equivalent safety or superiority over other investigational regimens.",
    evidenceStrength: "Official ASH abstract and independent confirmation of study design through registry.",
    limitations: "Open-label; post-trial treatment and unequal safety observation complicate comparisons.",
    nextMilestone: "Full publication, exposure-adjusted safety and regulator decisions.",
    verification: "12 December 07:00 CST embargo release; abstract 920; NCT04384484.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=684777",
    secondarySource: "https://clinicaltrials.gov/study/NCT04384484",
    indiaImpact: "India authorization and commercial availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "majic-ash-2026",
    title: "MAJIC shows different response timing and burden; primary PFS not yet reported",
    short: "MAJIC",
    category: "Phase III randomized evidence",
    status: "conference",
    statusLabel: "Interim descriptive results; not equivalence or a primary endpoint result",
    geography: "Global trial; ASH, United States",
    cancer: "Previously untreated chronic lymphocytic leukemia/small lymphocytic lymphoma",
    issue: "Oral acalabrutinib plus venetoclax (AV).",
    organization: "AstraZeneca; MAJIC investigators led by Matthew Davids",
    population: "607 untreated adults randomized; 10% had del(17p) or TP53 mutation.",
    comparator: "Open-label randomized Phase III versus venetoclax/obinutuzumab (VO), with response/MRD-guided treatment duration.",
    endpoint: "Primary PFS not reported; interim descriptive response, MRD and safety.",
    effect: "ORR 91.2% AV vs 90.7% VO. Undetectable MRD at 10^-5 was 23.5% vs 83.1% at year one and 38.2% vs 54.2% at year two. Median treatment duration 22.1 vs 11.5 months. CIs not supplied for these interim comparisons.",
    safety: "Grade 3+ AEs 55.7% vs 67.6%; grade 3+ infections 8.2% vs 10.5%; infusion-related reactions 54.4% with VO.",
    whyMatters: "Oral-only delivery trades infusion visits for longer treatment exposure in this study.",
    whoAffected: "Treatment-naive CLL/SLL patients and infusion and pharmacy services.",
    decisionImpact: "Can frame patient preference discussions, not establish equal PFS or interchangeable labels.",
    evidenceStrength: "Official ASH abstract and embargo release.",
    limitations: "Descriptive interim endpoints; no equivalence conclusion.",
    nextMilestone: "Primary PFS, mature outcomes and resource-use analysis.",
    verification: "12 December 07:00 CST embargo release; abstract 540.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=683767",
    secondarySource: "https://www.hematology.org/News-and-Media/Press-Releases/2026/AV-and-VO-Combinations-Yield-Similar-Responses-for-CLL-and-SLL",
    indiaImpact: "India authorization and commercial availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "excaliber-pfs-ash-2026",
    title: "EXCALIBER reports longer PFS with iberdomide triplet and more severe toxicity",
    short: "EXCALIBER-RRMM",
    category: "Phase III randomized evidence",
    status: "conference",
    statusLabel: "New Phase III PFS readout; previous U.S. accelerated approval is separate",
    geography: "Global trial; ASH, United States",
    cancer: "Relapsed or refractory multiple myeloma",
    issue: "Iberdomide/daratumumab/dexamethasone (IberDd).",
    organization: "Bristol Myers Squibb; EXCALIBER investigators",
    population: "800 adults in the confirmatory PFS population, 400 per arm, after prior therapy.",
    comparator: "Open-label randomized Phase III versus daratumumab/bortezomib/dexamethasone (DVd).",
    endpoint: "Confirmatory PFS; earlier MRD-negative complete response analysis distinct.",
    effect: "Median PFS 42.1 vs 19.7 months; HR 0.49 (95% CI 0.39-0.61). OS benefit not established.",
    safety: "Severe or life-threatening AEs 95% versus 76%; 10% discontinued iberdomide because of adverse events. Neutropenia and infections are material.",
    whyMatters: "Adds clinical-endpoint evidence after an earlier surrogate-based accelerated approval.",
    whoAffected: "Previously treated myeloma patients eligible for the tested regimens.",
    decisionImpact: "Weigh the reported progression delay against monitoring and infection burden; does not itself convert an approval.",
    evidenceStrength: "Official ASH readout and secondary congress confirmation; earlier MRD analysis peer-reviewed.",
    limitations: "Open-label, no comparison with other current novel triplets or cellular therapy.",
    nextMilestone: "Full PFS report, mature OS and FDA confirmation decision.",
    verification: "12 December 07:30 CST press embargo release; abstract 114; NCT04975997.",
    source: "https://www.hematology.org/News-and-Media/Press-Releases/2026/Iberdomide-Containing-Regimen-Doubles-Survival-in-Patients-with-MM",
    secondarySource: "https://www.ajmc.com/view/at-ash-myeloma-trials-test-whether-mrd-gains-translate-into-lasting-benefit",
    indiaImpact: "India authorization and commercial availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "monumental6-ash-2026",
    title: "MonumenTAL-6 reports interim PFS and OS gains against EPd/PVd",
    short: "MonumenTAL-6",
    category: "Phase III randomized evidence",
    status: "conference",
    statusLabel: "Interim randomized Phase III; combinations remain investigational for this use",
    geography: "International trial; ASH, United States",
    cancer: "Relapsed or refractory multiple myeloma",
    issue: "Teclistamab/talquetamab or talquetamab/pomalidomide.",
    organization: "Johnson & Johnson; MonumenTAL-6 investigators",
    population: "838 randomized after 1-4 prior lines; about 80% refractory to anti-CD38 therapy.",
    comparator: "Randomized Phase III versus investigator-choice elotuzumab/pomalidomide/dexamethasone or pomalidomide/bortezomib/dexamethasone.",
    endpoint: "Independent-review PFS primary and OS secondary.",
    effect: "PFS HR 0.11 (95% CI 0.08-0.16) for teclistamab/talquetamab and 0.27 (0.20-0.35) for talquetamab/pomalidomide, each vs control. OS HRs 0.38 (0.23-0.60) and 0.55 (0.36-0.83). Median follow-up 13.4 months.",
    safety: "Grade 3-4 AEs 84.9%, 85.0%, and 77.4%; grade 5 AEs 3.3%, 2.9%, and 2.3%. Requires attention to immune and infection toxicities.",
    whyMatters: "Randomized outcome evidence for patients frequently refractory to previous anti-CD38 therapy.",
    whoAffected: "Previously treated myeloma patients and facilities delivering bispecific therapy.",
    decisionImpact: "Distinguish these regimens from the FDA's recent separate teclistamab and talquetamab actions; no new approval inferred.",
    evidenceStrength: "Official ASH abstract and sponsor disclosure.",
    limitations: "Interim follow-up; neither experimental arm established superiority over other contemporary trials or treatment classes.",
    nextMilestone: "Longer follow-up, full safety report and regulator review.",
    verification: "12 December 07:30 CST embargo release; abstract 426; NCT06208150.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=692431",
    secondarySource: "https://clinicaltrials.gov/study/NCT06208150",
    indiaImpact: "India authorization and commercial availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "magnetismm5-ash-2026",
    title: "MagnetisMM-5 extends PFS with earlier-line elranatamab; severe infections common",
    short: "MagnetisMM-5",
    category: "Phase III randomized evidence",
    status: "conference",
    statusLabel: "Interim Phase III; overall survival immature",
    geography: "International trial; ASH, United States",
    cancer: "Relapsed or refractory multiple myeloma",
    issue: "Elranatamab monotherapy.",
    organization: "Pfizer; MagnetisMM-5 investigators",
    population: "497 in the primary comparison of 727 randomized; median two prior lines and 5.9% previously exposed to anti-CD38.",
    comparator: "Randomized Phase III versus daratumumab/pomalidomide/dexamethasone (DPd); additional combination arm not part of this primary comparison.",
    endpoint: "Central-review PFS primary; OS secondary.",
    effect: "Median PFS not reached (95% CI 41.7 months to not estimable) versus 27.1 months (17.6-32.5); HR 0.56 (0.42-0.74). OS immature.",
    safety: "Grade 3+ infections 43.9% vs 41.1%; CRS 72.0% with elranatamab (1.3% grade 3); ICANS 2.1% without grade 3-4 cases. Prophylaxis was added during the trial.",
    whyMatters: "Adds comparative evidence and quantifies the supportive-care burden.",
    whoAffected: "Previously treated myeloma patients and the teams managing prolonged immune suppression.",
    decisionImpact: "Earlier-line trial evidence is not a new label. Do not extrapolate directly to heavily anti-CD38-exposed populations.",
    evidenceStrength: "Official abstract and ASH press summary.",
    limitations: "Interim OS; only a small proportion previously exposed to anti-CD38; post-amendment analyses are subgroup data.",
    nextMilestone: "Full publication, longer OS, stratified infection data and regulatory decision.",
    verification: "12 December 07:30 CST embargo release; abstract 424; NCT05020236.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=695073",
    secondarySource: "https://www.hematology.org/News-and-Media/Press-Releases/2026/Elranatamab-Monotherapy-Prolongs-Progression-Free-Survival-in-Previously-Treated-Multiple-Myeloma",
    indiaImpact: "India authorization and commercial availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "majestic5-ramantamig-ash-2026",
    title: "Early MajesTEC-5 trispecific cohort shows deep responses in newly diagnosed myeloma",
    short: "MajesTEC-5 ramantamig",
    category: "Early clinical evidence",
    status: "conference",
    statusLabel: "Phase II conference signal; single cohort, no comparator",
    geography: "Multicenter; ASH, United States",
    cancer: "Transplant-eligible newly diagnosed multiple myeloma",
    issue: "Ramantamig with daratumumab and lenalidomide induction.",
    organization: "Johnson & Johnson; MajesTEC-5 investigators",
    population: "21 adults; median follow-up 7.1 months.",
    comparator: "Noncomparative Phase II cohort; no randomized comparison for this cohort.",
    endpoint: "Response, bone-marrow MRD and safety; feasibility of stem-cell collection.",
    effect: "ORR 100% (95% CI 83.9-100); complete response or better 81.0% (58.1-94.6); 20 of 20 evaluable patients achieved MRD negativity at cycle 3.",
    safety: "Grade 3-4 AEs in 16/21 and grade 3 infections in 3/21. Seventeen of 18 patients without prophylactic tocilizumab had grade 1-2 CRS.",
    whyMatters: "Tests a different modality for induction before transplant, with significant monitoring needs.",
    whoAffected: "Transplant-eligible patients and specialist centers.",
    decisionImpact: "Investigational; hypothesis-generating and not evidence to replace established induction.",
    evidenceStrength: "Official ASH abstract and press program.",
    limitations: "Small selected sample, short follow-up and MRD-evaluable denominator; no long-term control or survival evidence.",
    nextMilestone: "Larger comparative trials, transplant outcomes and longer infection follow-up.",
    verification: "12 December 07:30 CST embargo release; abstract 110.",
    source: "https://onlineprogram.hematology.org/paper-details.aspx?pid=688049",
    secondarySource: "https://www.hematology.org/News-and-Media/Press-Releases/2026/2026-ASH-Annual-Press-Program",
    indiaImpact: "India authorization and commercial availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "polarix-seven-year-ash-2026",
    title: "Seven-year POLARIX update does not establish an overall survival advantage",
    short: "POLARIX seven-year",
    category: "Long-term follow-up",
    status: "negative",
    statusLabel: "Exploratory sponsor-reported follow-up; OS confidence interval crosses 1",
    geography: "International trial; Roche release, Switzerland",
    cancer: "Previously untreated diffuse large B-cell lymphoma",
    issue: "Polatuzumab vedotin plus rituximab/cyclophosphamide/doxorubicin/prednisone (Pola-R-CHP).",
    organization: "Roche/Genentech; POLARIX investigators",
    population: "Original randomized ITT population of 879 adults; median new follow-up 84.8 months.",
    comparator: "Exploratory post hoc follow-up of randomized Phase III against R-CHOP.",
    endpoint: "Long-term OS and subsequent treatment.",
    effect: "Estimated seven-year OS 77.8% vs 74.4%; HR 0.87 (95% CI 0.66-1.15). New anti-lymphoma therapy 26.6% vs 36.2%.",
    safety: "Sponsor reported no new safety signals; no new comparative graded toxicity rates in the release.",
    whyMatters: "Long follow-up informs survivorship and need for later treatment without proving an OS advantage.",
    whoAffected: "Patients with first-line DLBCL and their care teams.",
    decisionImpact: "Does not change existing approvals or prove superiority for OS or within molecular subgroups.",
    evidenceStrength: "Official Roche release; prior randomized trial results peer-reviewed. Seven-year analysis not independently reproduced.",
    limitations: "Post hoc and exploratory; subgroup findings do not change the overall uncertainty.",
    nextMilestone: "Full public methods and follow-up publication.",
    verification: "12 December Roche public release; POLARIX NCT03274492.",
    source: "https://www.roche.com/media/releases/med-cor-2026-12-12",
    secondarySource: "https://clinicaltrials.gov/study/NCT03274492",
    indiaImpact: "No verified change to India availability or coverage from this follow-up; no new launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "summit-apex-ash-2026",
    title: "Bezuclastinib updates emphasize symptom burden in systemic mastocytosis",
    short: "SUMMIT and APEX",
    category: "Patient-reported outcomes and safety",
    status: "conference",
    statusLabel: "Sponsor-reported extensions; no new authorization inferred",
    geography: "United States sponsor; ASH, New Orleans",
    cancer: "Nonadvanced and advanced systemic mastocytosis (distinct populations)",
    issue: "Bezuclastinib symptom and safety follow-up.",
    organization: "Cogent Biosciences; SUMMIT and APEX investigators",
    population: "SUMMIT nonadvanced open-label extension included 103 treated patients; APEX advanced symptom follow-up reported separately.",
    comparator: "SUMMIT had an original randomized placebo-controlled phase; the new follow-up and comparison with a population survey are not randomized. APEX update is single-arm.",
    endpoint: "Symptoms, patient-reported outcomes and liver safety.",
    effect: "In APEX, 80% reported no/mild symptoms at week 52 vs 29% at baseline; no controlled effect, CI or evaluable denominator verified in the release. SUMMIT extension reported sustained symptom improvement.",
    safety: "SUMMIT extension: ALT/AST elevations in 9.7% through week 48, including one grade 3 ALT event. No grade 4 liver event reported in that extension.",
    whyMatters: "Symptoms are important even when mast-cell biomarker changes are available.",
    whoAffected: "People with mastocytosis and specialist teams; advanced and nonadvanced populations should not be conflated.",
    decisionImpact: "Supports following longer patient-reported and liver outcomes; do not infer approval for mastocytosis from other indications.",
    evidenceStrength: "Official manufacturer disclosure and separately peer-reviewed pivotal SUMMIT study.",
    limitations: "Open-label symptom estimates, survey selection and absence of a new randomized long-term comparison.",
    nextMilestone: "Regulator decision and longer controlled patient-reported outcomes with denominators.",
    verification: "12 December at 09:00 EST, ASH issuer release; SUMMIT and APEX.",
    source: "https://investors.cogentbio.com/news-releases/news-release-details/cogent-biosciences-announces-updated-clinical-results",
    secondarySource: "https://doi.org/10.1182/blood.2026035031",
    indiaImpact: "India authorization and commercial availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "advance-mm-ash-2026",
    title: "ADVANCE links deeper induction response with a secondary PFS signal",
    short: "ADVANCE",
    category: "Randomized Phase II evidence",
    status: "published",
    statusLabel: "Peer-reviewed randomized Phase II; updated secondary PFS analysis",
    geography: "Multicenter study; ASH, United States",
    cancer: "Newly diagnosed multiple myeloma",
    issue: "Subcutaneous daratumumab added to carfilzomib, lenalidomide and dexamethasone (D-KRd).",
    organization: "Ola Landgren, Sylvester Comprehensive Cancer Center and ADVANCE investigators",
    population: "288 adults aged 18-75; 148 vs 140; both transplant-eligible and ineligible patients within trial criteria.",
    comparator: "Randomized Phase II versus KRd alone.",
    endpoint: "Primary MRD negativity; PFS secondary.",
    effect: "MRD negativity 59% vs 33% (OR 2.9, 95% CI 1.8-4.9). Updated adjusted PFS HR 0.35 (95% CI 0.13-0.92), after median observed follow-up of 22.3 months; OS immature.",
    safety: "No unexpected safety signal reported in conference coverage; detailed comparative toxicity for this update not verified.",
    whyMatters: "Indicates that a deeper response may translate into longer disease control against this comparator.",
    whoAffected: "Adults with newly diagnosed myeloma being considered for a KRd-based regimen.",
    decisionImpact: "Does not compare D-KRd directly against other quadruplets or establish a new India indication.",
    evidenceStrength: "JAMA Oncology publication, journal release and congress report.",
    limitations: "Phase II secondary adjusted estimate with wide CI and short follow-up.",
    nextMilestone: "Mature OS, detailed harms and prospective direct comparisons.",
    verification: "12 December 18:30 EST journal release before IST cutoff; abstract 2241, NCT04268498.",
    source: "https://jamanetwork.com/journals/jamaoncology/fullarticle/2857884",
    secondarySource: "https://www.cancernetwork.com/view/daratumumab-plus-krd-improves-pfs-in-newly-diagnosed-multiple-myeloma",
    indiaImpact: "India authorization and commercial availability for this specific use not verified; no official India launch date announced.",
    cost: "Official regimen cost in original currency and INR not verified.",
    date: "12 December 2026"
  },
  {
    id: "taletrectinib-uk-eu-dec26",
    title: "Taletrectinib gains UK authorization and a positive EU committee opinion",
    short: "Taletrectinib UK / EU",
    category: "Regulatory and safety",
    status: "regulatory",
    statusLabel: "UK authorization; EU committee recommendation only",
    geography: "United Kingdom and European Union",
    cancer: "Advanced ROS1-positive non-small cell lung cancer",
    issue: "Oral taletrectinib monotherapy (Taldroz in the UK, Talemqi in the EU opinion).",
    organization: "Eisai Europe Limited and Eisai GmbH",
    population: "Adults with advanced ROS1-positive NSCLC; evidence includes ROS1 inhibitor-naive and pretreated patients.",
    comparator: "TRUST-I and TRUST-II: single-arm Phase II cohorts; no randomized comparator.",
    endpoint: "Independently reviewed response and response duration.",
    effect: "Peer-reviewed pooled confirmed response 88.8% in 160 ROS1 TKI-naive patients and 55.8% in 113 pretreated patients; cohort estimates, not comparative effects.",
    safety: "Common adverse effects include raised transaminases, diarrhea, nausea, vomiting and anemia.",
    whyMatters: "Adds a UK treatment option and moves EU review forward for a biomarker-defined population.",
    whoAffected: "Adults with advanced ROS1-positive NSCLC and their oncology teams.",
    decisionImpact: "Distinguish UK authorization from a pending European Commission decision and from reimbursement.",
    evidenceStrength: "MHRA and EMA notices, supported by published Phase II evidence.",
    limitations: "Single-arm cohorts; no direct comparison with other ROS1 inhibitors.",
    nextMilestone: "European Commission action, UK product information and coverage decisions.",
    verification: "UK notice 10 December; CHMP adopted 10 December and published 11 December; TRUST-I/II DOI 10.1200/JCO-25-00275.",
    source: "https://www.ema.europa.eu/en/medicines/human/EPAR/talemqi",
    secondarySource: "https://www.gov.uk/government/news/mhra-approves-taletrectinib-taldroz-for-the-treatment-of-advanced-lung-cancer",
    indiaImpact: "Official India authorization/availability for this specific use not verified; no official India launch date announced.",
    cost: "Official GBP, EUR and INR prices not verified.",
    date: "10-11 December 2026"
  },
  {
    id: "sonrotoclax-eu-chmp-dec26",
    title: "EU committee recommends conditional sonrotoclax authorization in mantle cell lymphoma",
    short: "Beqalzi",
    category: "Regulatory and safety",
    status: "regulatory",
    statusLabel: "Positive CHMP opinion; Commission decision pending at cutoff",
    geography: "European Union; global trial",
    cancer: "Relapsed or refractory mantle cell lymphoma",
    issue: "Sonrotoclax monotherapy after anti-CD20 directed therapy and a BTK inhibitor.",
    organization: "BeOne Medicines Ireland Limited",
    population: "Adults with both prior exposures; 103 patients in the dose cohort supporting the recommendation.",
    comparator: "Global multicenter open-label single-arm Phase I/II BGB-11417-201; no randomized comparator.",
    endpoint: "Independent review overall response and duration of response.",
    effect: "Company-reported ORR 52.4% (95% CI 42.4-62.4); FDA analysis of the program reported median response duration 15.8 months (95% CI 7.4 to not estimable).",
    safety: "Grade 3 or higher neutropenia 19.1%, infections 16.5%, and pneumonia 10.4% per sponsor; FDA warns about tumor lysis syndrome.",
    whyMatters: "Potential additional option for a population with few treatments after a BTK inhibitor.",
    whoAffected: "Adults with heavily pretreated MCL and hematology teams.",
    decisionImpact: "EU opinion is not final authorization; the earlier U.S. accelerated approval has its own eligibility.",
    evidenceStrength: "EMA assessment, sponsor filing disclosure and FDA corroboration of response evidence.",
    limitations: "Single-arm evidence; response does not establish a survival benefit or superiority.",
    nextMilestone: "Commission decision and confirmatory evidence.",
    verification: "CHMP opinion adopted 10 December and publicly posted 11 December; NCT05471843.",
    source: "https://www.ema.europa.eu/en/medicines/human/EPAR/beqalzi",
    secondarySource: "https://ir.beonemedicines.com/news/beone-medicines-announces-positive-chmp-opinion-for-beqalzi-in-relapsed-or-refractory-mantle-cell-lymphoma/28879d66-6d43-40a6-891b-0ef61ab47248",
    indiaImpact: "Official India authorization/availability for this specific use not verified; no official India launch date announced.",
    cost: "Official pricing in EUR and INR not verified.",
    date: "11 December 2026"
  },
  {
    id: "bevqolva-eu-chmp-dec26",
    title: "EU committee backs a bevacizumab biosimilar from Aurobindo subsidiary CuraTeQ",
    short: "Bevqolva",
    category: "Biosimilars and access",
    status: "regulatory",
    statusLabel: "Positive CHMP opinion; not an authorization or price decision",
    geography: "European Union; India-linked manufacturer",
    cancer: "Colorectal, breast, lung, renal, ovarian/fallopian tube/peritoneal and cervical cancers, within specified indications",
    issue: "Bevqolva (bevacizumab) against the Avastin reference product.",
    organization: "CuraTeQ Biologics s.r.o., Aurobindo group",
    population: "Adults in the approved-reference settings proposed by CHMP; conditions differ by indication.",
    comparator: "Totality-of-evidence biosimilarity assessment against Avastin; not a superiority study.",
    endpoint: "Comparability of quality, efficacy and safety.",
    effect: "EMA concluded high similarity with comparable efficacy and safety; quantitative estimates not reported in the public opinion summary.",
    safety: "EMA assessed comparable safety; indication-specific prescribing and warnings remain relevant.",
    whyMatters: "Could broaden supplier choice if authorized and procured; no savings are established.",
    whoAffected: "Patients receiving bevacizumab and procurement teams.",
    decisionImpact: "Track EU authorization and tenders; manufacturing links do not establish Indian access.",
    evidenceStrength: "EMA product-specific positive opinion and public meeting highlights.",
    limitations: "No postauthorization pricing, procurement or local access evidence.",
    nextMilestone: "European Commission decision, product information and procurement disclosures.",
    verification: "CHMP adopted 10 December; opinion made public 11 December.",
    source: "https://www.ema.europa.eu/en/medicines/human/EPAR/bevqolva",
    secondarySource: "https://www.ema.europa.eu/en/news/meeting-highlights-committee-medicinal-products-human-use-chmp-7-10-december-2026",
    indiaImpact: "No India authorization or commercial availability verified for this brand; no official India launch date announced.",
    cost: "Official pricing in EUR and INR not verified.",
    date: "11 December 2026"
  },
  {
    id: "pimicotinib-eu-negative-dec26",
    title: "EU committee recommends refusal of pimicotinib for TGCT",
    short: "Pimjetmi EU opinion",
    category: "Regulatory and safety",
    status: "negative",
    statusLabel: "CHMP negative opinion; not an efficacy failure or U.S. withdrawal",
    geography: "European Union; international trial",
    cancer: "Tenosynovial giant cell tumor (TGCT), a nonmalignant but potentially disabling neoplasm",
    issue: "Pimicotinib proposed for TGCT in adults and adolescents from age 12.",
    organization: "Merck Europe B.V.; European Medicines Agency CHMP",
    population: "Proposed EU population age 12 and older. MANEUVER enrolled patients with symptomatic disease for whom surgery could cause dysfunction or serious morbidity.",
    comparator: "Phase III randomized double-blind pimicotinib versus placebo; not versus the EU orphan comparator vimseltinib (Romvimza).",
    endpoint: "Central-review response at week 25; EU orphan-exclusivity exception evaluated separately.",
    effect: "In MANEUVER, ORR 56% (95% CI 42-68) versus 3.2% (0.1-17). CHMP did not recommend authorization; the reported issue was Romvimza's orphan exclusivity and insufficient evidence for a clinical advantage exception.",
    safety: "Common adverse reactions include rash, pruritus, facial/peripheral edema and fatigue; U.S. labeling includes hepatotoxicity monitoring.",
    whyMatters: "Demonstrates why positive placebo-controlled results and approval in another jurisdiction do not guarantee EU entry.",
    whoAffected: "People with symptomatic TGCT and sarcoma/orthopedic oncology teams.",
    decisionImpact: "Do not interpret the negative opinion as a negative Phase III trial or withdrawal of the separate U.S. approval.",
    evidenceStrength: "EMA regulatory decision and FDA pivotal trial assessment.",
    limitations: "No direct comparison with Romvimza; final EU process pending at cutoff.",
    nextMilestone: "Re-examination, if requested, or Commission decision.",
    verification: "CHMP outcome public 11 December; MANEUVER NCT05804045.",
    source: "https://www.ema.europa.eu/en/medicines/human/EPAR/pimjetmi",
    secondarySource: "https://www.fda.gov/drugs/cancer-approvals/fda-approves-pimicotinib-symptomatic-tenosynovial-giant-cell-tumor",
    indiaImpact: "Official India authorization/availability for this specific use not verified; no official India launch date announced.",
    cost: "Official pricing in EUR and INR not verified.",
    date: "11 December 2026"
  },
  {
    id: "serena4-sabcs-2026",
    title: "SERENA-4 misses first-line PFS endpoint for camizestrant plus palbociclib",
    short: "SERENA-4",
    category: "Negative Phase III treatment evidence",
    status: "negative",
    statusLabel: "Conference-only detailed results; primary endpoint not met",
    geography: "International trial; SABCS, United States",
    cancer: "ER-positive, HER2-negative advanced breast cancer",
    issue: "Upfront camizestrant plus palbociclib.",
    organization: "AstraZeneca; SERENA-4 investigators",
    population: "1,371 randomized; no prior systemic therapy for advanced disease.",
    comparator: "Double-blind Phase III versus anastrozole plus palbociclib.",
    endpoint: "Investigator-assessed progression-free survival (PFS).",
    effect: "Median PFS 30.9 months (95% CI 27.8-33.9) vs 27.6 months (24.9-30.4); HR 0.90 (0.79-1.03), P=.123 vs required P<.046. Immature OS HR 0.98 (0.81-1.18).",
    safety: "Photopsia 20.6% vs 5.3%; bradycardia 16.6% vs 1.2%, all grade 1-2. One adverse-event death considered possibly related to camizestrant.",
    whyMatters: "Tests upfront substitution, not the distinct strategy of switching after detection of emergent ESR1 mutation.",
    whoAffected: "Patients starting endocrine therapy for advanced breast cancer and treating teams.",
    decisionImpact: "Does not support routine upfront substitution or alter the separate U.S. accelerated approval for ESR1-triggered switching.",
    evidenceStrength: "Randomized conference readout cross-checked against official SABCS program and prior sponsor top line.",
    limitations: "Exploratory mutation subgroups cannot rescue the primary endpoint; OS not mature.",
    nextMilestone: "Peer-reviewed full report and longer follow-up.",
    verification: "11 December SABCS GS3-2; NCT04711252.",
    source: "https://www.onclive.com/view/first-line-camizestrant-plus-palbociclib-misses-pfs-end-point-in-er-her2-advanced-breast-cancer",
    secondarySource: "https://sabcs.org/events/2026/general-session-3-2/",
    indiaImpact: "Official India authorization/availability for this specific use not verified; no official India launch date announced.",
    cost: "Trial pricing and official access costs in original currency and INR not verified.",
    date: "11 December 2026"
  },
  {
    id: "ember3-final-os-sabcs-2026",
    title: "Final EMBER-3 survival estimate favors imlunestrant but misses its statistical boundary",
    short: "EMBER-3 final OS",
    category: "Phase III randomized evidence",
    status: "negative",
    statusLabel: "Conference-only final OS; nominal result, not statistically significant per design",
    geography: "International trial; SABCS, United States",
    cancer: "ER-positive, HER2-negative advanced breast cancer with ESR1 mutation",
    issue: "Imlunestrant monotherapy after endocrine progression; separate combination update.",
    organization: "Eli Lilly; EMBER-3 investigators",
    population: "256 patients with ESR1-mutated disease in the OS comparison (138 vs 118).",
    comparator: "Phase III randomized comparison with investigator-choice standard endocrine monotherapy.",
    endpoint: "Final overall survival (OS), with prespecified multiplicity-adjusted testing.",
    effect: "Median OS 34.4 months (95% CI 25.4-38.9) vs 23.2 months (18.4-29.1); HR 0.65 (0.47-0.90); nominal P=.0093 did not cross the final P=.0000054 boundary.",
    safety: "Grade 3 or higher treatment-emergent events 20% with imlunestrant, 23% with standard endocrine therapy, and 56% with imlunestrant plus abemaciclib in the separate combination arm.",
    whyMatters: "A favorable effect estimate and ordinary CI do not establish a confirmatory survival benefit.",
    whoAffected: "Patients with ESR1-mutated disease after endocrine therapy and treating teams.",
    decisionImpact: "Keep estimated survival and the testing result separate. Earlier U.S. approvals are distinct from this readout.",
    evidenceStrength: "Randomized final conference analysis; prior primary Phase III publication and official program.",
    limitations: "Limited remaining alpha under the analysis hierarchy; exploratory subgroups cannot determine sequencing.",
    nextMilestone: "Peer-reviewed final analysis and label or guideline decisions, if any.",
    verification: "11 December SABCS GS3-1; NCT04975308.",
    source: "https://www.onclive.com/view/final-ember-3-analysis-shows-numerical-os-gain-with-imlunestrant-in-esr1-mutated-breast-cancer",
    secondarySource: "https://sabcs.org/events/2026/general-session-3-2/",
    indiaImpact: "Official India authorization/availability for this specific use not verified; no official India launch date announced.",
    cost: "Trial pricing and official access costs in original currency and INR not verified.",
    date: "11 December 2026"
  },
  {
    id: "horizon-breast07-sabcs-2026",
    title: "HORIZON-Breast07 improves interim first-line PFS; survival remains immature",
    short: "HORIZON-Breast07",
    category: "Phase III randomized evidence",
    status: "conference",
    statusLabel: "Conference-only interim efficacy; investigational first-line use",
    geography: "China; SABCS, United States",
    cancer: "HER2-positive recurrent or metastatic breast cancer",
    issue: "Trastuzumab rezetecan with or without pertuzumab.",
    organization: "Jiangsu Hengrui; HORIZON-Breast07 investigators",
    population: "868 patients not previously treated for recurrent or metastatic disease.",
    comparator: "Open-label Phase III: rezetecan, rezetecan plus pertuzumab, or taxane/trastuzumab/pertuzumab (THP).",
    endpoint: "Blinded central review PFS; overall survival (OS) immature.",
    effect: "Interim PFS HR vs THP 0.34 (95% CI 0.26-0.46) for monotherapy and 0.23 (0.17-0.32) for combination. At 24 months: 63.4%, 76.1%, and 35.3%; 39 deaths at cutoff.",
    safety: "Grade 3 or higher events 76.6%, 83.0%, and 73.3%; ILD 2.4%, 1.7%, and 0.3%, respectively.",
    whyMatters: "Shows randomized benefit against its trial control while identifying a pulmonary safety concern.",
    whoAffected: "Patients with HER2-positive advanced disease and oncology teams.",
    decisionImpact: "Supports first-line regulatory review, not superiority over ADC-based regimens outside this trial.",
    evidenceStrength: "Randomized Phase III congress readout and trial registry.",
    limitations: "Interim follow-up and immature OS; no head-to-head comparison with other ADC regimens.",
    nextMilestone: "Peer-reviewed report, mature OS and indication-specific decisions.",
    verification: "11 December SABCS GS3; NCT06057610.",
    source: "https://www.targetedonc.com/view/sabcs-2026-friday-presentation-recap-serds-her2",
    secondarySource: "https://clinicaltrials.gov/study/NCT06057610",
    indiaImpact: "Official India authorization/availability for this specific use not verified; no official India launch date announced.",
    cost: "Trial pricing and official access costs in original currency and INR not verified.",
    date: "11 December 2026"
  },
  {
    id: "adapt-her2-iv-sabcs-2026",
    title: "ADAPT-HER2-IV misses overall pCR objective; longer-course cohort is exploratory",
    short: "ADAPT-HER2-IV",
    category: "Neoadjuvant evidence",
    status: "negative",
    statusLabel: "Conference-only randomized Phase II; overall objective missed",
    geography: "Germany-led; SABCS, United States",
    cancer: "Early HER2-positive breast cancer",
    issue: "Neoadjuvant trastuzumab deruxtecan (T-DXd) monotherapy.",
    organization: "West German Study Group; Nadia Harbeck and investigators",
    population: "401 across two risk cohorts, predominantly stage I (249) and stage II (152).",
    comparator: "Randomized 2:1 within each cohort versus paclitaxel/trastuzumab/pertuzumab at 12 weeks or taxane/carboplatin/trastuzumab/pertuzumab at 18 weeks.",
    endpoint: "Pathologic complete response (pCR).",
    effect: "Overall pCR 45% vs 59%; prespecified overall objective missed. At 12 weeks: 37% vs 62%; 18 weeks: 59% vs 54%, exploratory; CIs not reported in AACR release.",
    safety: "Five low-grade ILD cases reported across cohorts; one grade 2 did not resolve and led to discontinuation.",
    whyMatters: "Tests a possible reduction in conventional chemotherapy burden without assuming that the ADC has no cytotoxic payload.",
    whoAffected: "Patients with early HER2-positive breast cancer and their clinical teams.",
    decisionImpact: "The 18-week cohort does not establish equivalence; this monotherapy approach remains investigational and distinct from the U.S. neoadjuvant sequential combination label.",
    evidenceStrength: "AACR organizer release corroborated by ASCO Post.",
    limitations: "Different cohorts and control regimens; pCR is not a long-term outcome.",
    nextMilestone: "Further cohort results, complete safety and event-free survival follow-up.",
    verification: "11 December SABCS GS3-8.",
    source: "https://www.aacr.org/about-the-aacr/newsroom/news-releases/neoadjuvant-trastuzumab-deruxtecan-may-be-a-chemotherapy-free-option-for-certain-women-with-stage-2-her2-positive-breast-cancer/",
    secondarySource: "https://ascopost.com/articles/2026/12-december/sabcs-2026-early-study-findings-suggest-neoadjuvant-t-dxd-as-possible-alternative-to-chemotherapy-based-regimen-for-her2-positive-breast-cancer/",
    indiaImpact: "Official India authorization/availability for this specific use not verified; no official India launch date announced.",
    cost: "Trial pricing and official access costs in original currency and INR not verified.",
    date: "11 December 2026"
  },
  {
    id: "stop-her2-sabcs-2026",
    title: "STOP-HER2 meets one-year benchmark after monitored treatment interruption",
    short: "STOP-HER2",
    category: "Care delivery and treatment burden",
    status: "conference",
    statusLabel: "Conference-only nonrandomized Phase II; not a standard-of-care change",
    geography: "United States; multicenter SABCS presentation",
    cancer: "Metastatic HER2-positive breast cancer",
    issue: "Interrupt HER2-targeted maintenance in exceptional responders under close monitoring.",
    organization: "Translational Breast Cancer Research Consortium; Fred Hutch; Heather Parsons",
    population: "52 in the stopping cohort, with disease controlled by first-line HER2 therapy for at least three years; 30 in a parallel continuation cohort.",
    comparator: "Nonrandomized Phase II against a prespecified 68% benchmark; continuation cohort observational, not a causal comparator.",
    endpoint: "Alive and progression-free at 52 weeks.",
    effect: "88.5% remained alive and progression-free after stopping; published lower confidence bound 80.6%; five progressions, one withdrawal and one loss to follow-up.",
    safety: "Progression despite prior durable control was observed, so monitoring and ability to resume treatment are relevant; comparative safety not demonstrated.",
    whyMatters: "Long-term infusion visits and toxicity affect quality of life; interruption could reduce burden in selected patients if validated.",
    whoAffected: "Exceptional responders and teams with access to close follow-up.",
    decisionImpact: "Do not apply routinely; findings support trials of selection, surveillance and retreatment strategies.",
    evidenceStrength: "AACR official presentation release and independent congress coverage.",
    limitations: "Highly selected patients, short follow-up and nonrandomized comparison; not evidence of cure.",
    nextMilestone: "Longer follow-up, confirmatory study and validated selection markers.",
    verification: "11 December SABCS GS3-10, TBCRC 062.",
    source: "https://www.aacr.org/about-the-aacr/newsroom/news-releases/patients-with-metastatic-her2-positive-breast-cancer-who-experienced-durable-responses-to-her2-targeted-therapy-may-stop-treatment-after-three-years/",
    secondarySource: "https://ascopost.com/articles/2026/12-december/stopping-her2-targeted-therapy-possible-for-select-patients-with-her2-positive-metastatic-breast-cancer/",
    indiaImpact: "Indian adoption and monitoring access for the specific strategy not verified; product launch not applicable.",
    cost: "Resource use and cost differences in USD or INR not reported.",
    date: "11 December 2026"
  },
  {
    id: "immunotherapy-live-birth-dec26",
    title: "Canadian study reports live births after immunotherapy; fertility effect remains uncertain",
    short: "Live births after immunotherapy",
    category: "Survivorship and reproductive health",
    status: "published",
    statusLabel: "Peer-reviewed observational cohort; unadjusted comparisons",
    geography: "Canada; Ontario research team",
    cancer: "Cancer across multiple sites",
    issue: "Live births and other reproductive events after oncologic immunotherapy.",
    organization: "Anouk Benseler, Lena Nguyen, Lilian Gien and Sunnybrook-affiliated investigators",
    population: "Girls and women aged 15 to 49 with cancer.",
    comparator: "Observational cohort comparing immunotherapy exposure with treatment without immunotherapy.",
    endpoint: "Live birth and reproductive events; not an interventional pregnancy-safety study.",
    effect: "Live births were observed; no statistically significant difference in unadjusted rates in the journal release. Effect estimates and CIs were not verified from the accessible summary.",
    safety: "Pregnancy safety, fetal toxicity and fertility equivalence are not established by these data.",
    whyMatters: "Adds evidence to a sparsely studied survivorship question.",
    whoAffected: "Reproductive-age patients, families and oncofertility teams.",
    decisionImpact: "Supports individualized fertility counseling and better prospective follow-up, not changing treatment timing or pregnancy precautions.",
    evidenceStrength: "Peer-reviewed publication indexed by JAMA and official journal media release.",
    limitations: "Unadjusted observational comparisons, with potential confounding by age, disease, treatment and intent to conceive.",
    nextMilestone: "Full adjusted analyses, drug-specific data and prospective reproductive safety follow-up.",
    verification: "11 December 11:00 EST journal release; DOI 10.1001/jamanetworkopen.2026.48547.",
    source: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2857918",
    secondarySource: "https://media.jamanetwork.com/media-releases/10.1001/jamanetworkopen.2026.48547",
    indiaImpact: "India-specific outcomes and service coverage not verified; authorization and launch not applicable to the study.",
    cost: "Fertility-care costs in CAD and INR not reported.",
    date: "11 December 2026"
  },
  {
    id: "keytruda-dmmr-endometrial-eu-dec26",
    title: "EU committee recommends adjuvant pembrolizumab for high-risk dMMR endometrial cancer",
    short: "Keytruda adjuvant dMMR",
    category: "Regulatory and safety",
    status: "regulatory",
    statusLabel: "Positive CHMP opinion; Commission decision pending",
    geography: "European Union; international trial",
    date: "11 December 2026",
    cancer: "High-risk mismatch repair-deficient (dMMR) endometrial cancer",
    issue: "Pembrolizumab in combination with adjuvant chemotherapy with or without radiation.",
    organization: "Merck Sharp & Dohme B.V.; EMA CHMP",
    population: "Adults at high risk of recurrence; the prespecified dMMR subgroup comprised 281 of the 1,095 randomized patients after surgery with curative intent.",
    comparator: "Double-blind Phase III KEYNOTE-B21: pembrolizumab versus placebo with adjuvant carboplatin/paclitaxel, with or without radiation.",
    endpoint: "Disease-free survival (DFS); this regulatory action addresses the prespecified dMMR subgroup.",
    effect: "In the published analysis, dMMR DFS HR 0.31 (95% CI 0.14-0.69), versus 1.02 (0.79-1.32) overall, which missed the primary DFS endpoint. No formal hypothesis test was planned for the subgroup.",
    safety: "Immune-mediated toxicities remain relevant; the published dMMR analysis reported no treatment-related deaths.",
    whyMatters: "Potentially adds a biomarker-selected postoperative option rather than extending treatment to all high-risk patients.",
    whoAffected: "Adults with high-risk dMMR endometrial cancer after surgery and their gynecologic oncology teams.",
    decisionImpact: "Supports review of MMR testing and adjuvant pathways if authorized; not a Commission approval, and not the advanced/recurrent indication.",
    evidenceStrength: "Official EMA product-specific opinion and peer-reviewed Phase III subgroup report.",
    limitations: "Overall DFS was negative; dMMR results were prespecified but not a formally tested primary analysis. Long-term OS not established here.",
    nextMilestone: "European Commission decision, updated label and longer-term outcomes.",
    verification: "CHMP adopted 10 December; publicly posted 11 December. KEYNOTE-B21 / NCT04634877.",
    source: "https://www.ema.europa.eu/en/medicines/human/variation/keytruda-3",
    secondarySource: "https://ascopubs.org/doi/10.1200/JCO-24-01887",
    indiaImpact: "India authorization and availability for this specific postoperative regimen not verified; no official India launch date announced.",
    cost: "Official regimen pricing in original currency and INR not verified."
  },
  {
    id: "ema-oncology-pending-details-dec26",
    title: "EU committee lists a positive Herzuma opinion; product-specific terms pending",
    short: "Herzuma formulation",
    category: "Regulatory and access",
    status: "regulatory",
    statusLabel: "Emerging signal: CHMP recommendation; final wording not published",
    geography: "European Union",
    cancer: "HER2-positive cancers; exact scope to confirm",
    issue: "CHMP bulletin lists a positive opinion. The draft agenda describes a 600 mg subcutaneous trastuzumab formulation.",
    organization: "EMA CHMP and Celltrion Healthcare Hungary",
    population: "Final affected populations not specified in the highlights.",
    comparator: "Not applicable to the regulatory listing; no comparative claim.",
    endpoint: "Publication of product-specific opinion and authorized wording.",
    effect: "Not applicable to the announcement; no comparative effect asserted.",
    safety: "New-formulation or indication-specific safety not verified without the product-specific decision.",
    whyMatters: "A new route could change administration time and infusion capacity if authorized.",
    whoAffected: "Oncology pharmacy teams and patients receiving trastuzumab.",
    decisionImpact: "Await final product-specific documents before changing ordering, eligibility or route.",
    evidenceStrength: "Official CHMP highlights and draft agenda; agenda is not a decision.",
    limitations: "Highlights list products but do not specify binding wording; no EU or India authorization inferred.",
    nextMilestone: "Obtain the adopted Herzuma opinion and then the Commission decision.",
    verification: "CHMP 7-10 December meeting, public highlights 11 December.",
    source: "https://www.ema.europa.eu/en/news/meeting-highlights-committee-medicinal-products-human-use-chmp-7-10-december-2026",
    secondarySource: "https://www.ema.europa.eu/en/documents/agenda/agenda-chmp-meeting-7-10-december-2026_en.pdf",
    indiaImpact: "No India changes verified; no official launch dates announced.",
    cost: "Original-currency and INR price changes not verified.",
    date: "11 December 2026"
  },
  {
    id: "teclistamab-fda-dec-2026",
    title: "FDA expands teclistamab monotherapy in relapsed or refractory myeloma",
    short: "Tecvayli monotherapy",
    category: "Regulatory and safety",
    status: "regulatory",
    statusLabel: "U.S. FDA label expansion",
    geography: "United States; multicenter evidence",
    cancer: "Relapsed or refractory multiple myeloma",
    issue: "Teclistamab as monotherapy, distinct from the daratumumab combination.",
    organization: "Janssen Biotech (Johnson & Johnson)",
    population: "Adults after one prior line including an immunomodulatory agent and anti-CD38 antibody, or at least two prior lines including a proteasome inhibitor, immunomodulatory agent and anti-CD38 antibody. MajesTEC-9 enrolled 593 with 1-3 prior lines including anti-CD38 and lenalidomide.",
    comparator: "Randomized open-label Phase III vs investigator-selected pomalidomide/bortezomib/dexamethasone or carfilzomib/dexamethasone.",
    endpoint: "Independent-review PFS; OS secondary.",
    effect: "Median PFS not reached (95% CI 26.3 months to not estimable) vs 8.2 months (7.0-9.4); HR 0.29 (0.23-0.38). Median OS not reached in either group; HR 0.60 (0.43-0.83).",
    safety: "Boxed warning for cytokine release syndrome (CRS) and neurologic toxicity including ICANS; restricted REMS. Grade 3-4 adverse events 84.9% vs 76.3% in the Phase III report.",
    whyMatters: "Makes single-agent treatment available earlier to eligible U.S. patients.",
    whoAffected: "Adults with prior anti-CD38 exposure and myeloma teams.",
    decisionImpact: "Review exact prior-line requirements and site capacity for monitoring. Project Orbis participation does not establish approvals elsewhere.",
    evidenceStrength: "FDA decision and peer-reviewed randomized evidence.",
    limitations: "Open-label; no head-to-head comparison with another bispecific or CAR-T.",
    nextMilestone: "Monitor updated labeling, uptake, safety and regulator-specific decisions.",
    verification: "FDA, 10 December; MajesTEC-9, NCT05572515.",
    source: "https://www.fda.gov/drugs/cancer-approvals/fda-approves-teclistamab-relapsed-or-refractory-multiple-myeloma",
    secondarySource: "https://doi.org/10.1056/NEJMoa2603870",
    indiaImpact: "India authorization and commercial availability for this specific indication not verified; no official India launch date announced.",
    cost: "Official price in original currency (USD) and INR not verified; no currency conversion applied.",
    date: "10 December 2026"
  },
  {
    id: "talquetamab-fda-dec-2026",
    title: "FDA approves earlier talquetamab combinations and converts late-line monotherapy",
    short: "Talvey combinations and conversion",
    category: "Regulatory and safety",
    status: "regulatory",
    statusLabel: "U.S. combination approval and traditional monotherapy approval",
    geography: "United States; multicenter evidence",
    cancer: "Relapsed or refractory multiple myeloma",
    issue: "Talquetamab with daratumumab/hyaluronidase-fihj, with or without pomalidomide; separate traditional approval of monotherapy.",
    organization: "Janssen Biotech (Johnson & Johnson)",
    population: "Adults after at least one prior line including a proteasome inhibitor and an immunomodulatory agent for the combinations. Monotherapy after at least four prior therapies including those classes and anti-CD38. Phase III randomized 864.",
    comparator: "Open-label Phase III MonumenTAL-3; both talquetamab arms vs daratumumab/pomalidomide/dexamethasone.",
    endpoint: "Independent-review PFS; OS immature.",
    effect: "PFS HR 0.28 (95% CI 0.20-0.40) with pomalidomide and 0.33 (0.24-0.46) without, each vs control. Median not estimable in either experimental arm vs 24 months (19 to not estimable). OS immature at 24.6 months.",
    safety: "Boxed warning for CRS and neurologic toxicity including ICANS; restricted Tecvayli-Talvey REMS.",
    whyMatters: "Adds earlier U.S. treatment options and confirms the original late-line indication.",
    whoAffected: "Eligible adults with relapsed/refractory disease and myeloma teams.",
    decisionImpact: "Distinguish the two combination options from the monotherapy conversion; do not infer equivalence between experimental arms.",
    evidenceStrength: "FDA decision and peer-reviewed randomized evidence.",
    limitations: "Open-label; approval of the late-line use does not mean the confirmatory study directly tested late-line monotherapy.",
    nextMilestone: "Mature OS, monitoring experience and indication-specific local decisions.",
    verification: "FDA, 10 December; MonumenTAL-3, NCT05455320.",
    source: "https://www.fda.gov/drugs/cancer-approvals/fda-approves-two-additional-multiple-myeloma-indications-talquetamab-tgvs",
    secondarySource: "https://doi.org/10.1056/NEJMoa2604657",
    indiaImpact: "CDSCO's March CT-18 list records a separate later-line entry. Indian authorization for these combinations and commercial availability not verified; no official India launch date announced.",
    cost: "Official price in original currency (USD) and INR not verified; no currency conversion applied.",
    date: "10 December 2026"
  },
  {
    id: "posnoc-sabcs-2026",
    title: "POSNOC misses noninferiority for omitting further axillary treatment",
    short: "POSNOC",
    category: "Surgery and radiotherapy",
    status: "negative",
    statusLabel: "Conference-only; prespecified noninferiority margin missed",
    geography: "United Kingdom, Australia and New Zealand; SABCS, United States",
    cancer: "Early invasive breast cancer with sentinel-node macrometastases",
    issue: "Omit further axillary treatment after upfront surgery.",
    organization: "Amit Goyal and UK-ANZ POSNOC investigators",
    population: "1,900 women with T1-T2 invasive disease and one or two sentinel-node macrometastases; breast-conserving surgery or mastectomy.",
    comparator: "Randomized noninferiority trial: no further axillary treatment (962) vs axillary dissection or irradiation (938).",
    endpoint: "Five-year axillary recurrence, with a 2 percentage point noninferiority margin.",
    effect: "1.7% vs 0.6%; absolute difference 1.1 percentage points (95% CI 0.1-2.3). Upper CI crossed the margin. OS HR 1.30 (0.90-1.80).",
    safety: "Three-year lymphedema in the UK cohort was 4% vs 10% on one questionnaire and 11% vs 16% on another.",
    whyMatters: "Quantifies a trade-off between better regional control and arm morbidity.",
    whoAffected: "Selected patients with limited nodal macrometastases after upfront surgery.",
    decisionImpact: "Supports individualized discussion; does not establish routine omission as noninferior.",
    evidenceStrength: "Randomized study reported at SABCS; registry verifies design.",
    limitations: "Conference-only; no inference to residual nodal disease after neoadjuvant therapy.",
    nextMilestone: "Full peer-reviewed report and longer follow-up.",
    verification: "SABCS GS2-5, 10 December; NCT02401685.",
    source: "https://www.hmpgloballearningnetwork.com/site/onc/news/posnoc-misses-noninferiority-endpoint-omission-axillary-treatment",
    secondarySource: "https://clinicaltrials.gov/study/NCT02401685",
    indiaImpact: "Regulatory authorization and commercial launch not applicable to this care strategy; Indian adoption or reimbursement not verified.",
    cost: "Comparative costs in original currency and INR not reported.",
    date: "10 December 2026"
  },
  {
    id: "amateras-bc-sabcs-2026",
    title: "Japanese HER2-positive study meets surgery-omission benchmark in selected responders",
    short: "AMATERAS-BC",
    category: "Surgery and radiotherapy",
    status: "conference",
    statusLabel: "Conference-only; single-arm benchmark, not equivalence",
    geography: "Japan; SABCS, United States",
    cancer: "Early HER2-positive breast cancer",
    issue: "Omit breast and axillary surgery after a clinical complete response to neoadjuvant chemotherapy and dual HER2 blockade, then give radiotherapy and continued HER2 blockade.",
    organization: "Japan Clinical Oncology Group; Gunma Prefectural Cancer Center",
    population: "353 enrolled; 327 evaluated for response; 195 met omission criteria based on examination and imaging, plus negative needle biopsy for hormone receptor-positive disease.",
    comparator: "Prospective multicenter single-arm Phase III; prespecified historical benchmark of 93%, no randomized surgery comparator.",
    endpoint: "Three-year distant metastasis-free survival (DMFS).",
    effect: "DMFS 98.5% (95% CI 95.3-99.5%) at three years; median follow-up 4.3 years. Five local recurrences; cumulative incidence estimate 3.1% at 4.3 years.",
    safety: "Grade 3 or higher heart failure in 1.6% during post-response therapy; no significant radiation pneumonitis reported.",
    whyMatters: "Tests whether a tightly defined subset can avoid surgery without abandoning local treatment.",
    whoAffected: "Patients meeting the trial response criteria and teams able to provide close surveillance and salvage.",
    decisionImpact: "Investigational strategy; not a reason to omit surgery based on imaging alone outside the studied approach.",
    evidenceStrength: "Prospective data from SABCS, cross-checked with the AACR release and conference reporting.",
    limitations: "Nonrandomized, selected patients, limited long-term follow-up, particularly for hormone receptor-positive disease.",
    nextMilestone: "Peer-reviewed data, later recurrence and quality-of-life outcomes.",
    verification: "SABCS GS2-1, 10 December; JCOG1806.",
    source: "https://medicalxpress.com/news/2026-12-women-early-stage-her2-positive.html",
    secondarySource: "https://www.hmpgloballearningnetwork.com/site/onc/news/amateras-bc-meets-3-year-survival-endpoint-after-breast-surgery-omission-selected",
    indiaImpact: "Regulatory authorization and commercial launch not applicable to this care strategy; Indian adoption or reimbursement not verified.",
    cost: "Comparative costs in JPY and INR not reported.",
    date: "10 December 2026"
  },
  {
    id: "prospect-10y-sabcs-2026",
    title: "PROSPECT reports 10-year recurrence after MRI-selected radiotherapy omission",
    short: "PROSPECT 10-year",
    category: "Surgery and radiotherapy",
    status: "conference",
    statusLabel: "Conference-only long-term follow-up; nonrandomized",
    geography: "Australia; SABCS, United States",
    cancer: "Stage I non-triple-negative breast cancer",
    issue: "Preoperative MRI plus low-risk pathology to select patients for radiotherapy omission after breast-conserving surgery.",
    organization: "Breast Cancer Trials (Australia and New Zealand); Royal Melbourne Hospital investigators",
    population: "443 patients aged 50 or older; 201 MRI/pathology-selected patients omitted radiotherapy.",
    comparator: "Single-arm Phase II with a separate, differently selected standard-care group (242), not a randomized comparator.",
    endpoint: "Ipsilateral invasive recurrence.",
    effect: "Omission group: 0.5% at five years and 3.5% at ten years; standard-care group 3.6% at ten years. CIs not reported in the release.",
    safety: "Comparative toxicity not reported in the release; recurrence continues after year five.",
    whyMatters: "Long-term follow-up helps frame the local-recurrence risk of omission in carefully selected patients.",
    whoAffected: "Early breast cancer patients with MRI access and favorable clinicopathological findings.",
    decisionImpact: "Can inform future selection research; neither radiotherapy equivalence nor dual omission of endocrine treatment is established.",
    evidenceStrength: "AACR congress data; earlier follow-up published in The Lancet.",
    limitations: "No randomized control; different risk profiles; few events and variable endocrine adherence.",
    nextMilestone: "Peer-reviewed 10-year data and PROSPECT International validation.",
    verification: "SABCS GS2-3, 10 December.",
    source: "https://www.aacr.org/about-the-aacr/newsroom/news-releases/mri-may-help-identify-which-patients-with-early-stage-breast-cancer-can-skip-radiotherapy-after-surgery/",
    secondarySource: "https://sabcs.org/program-print/?sabcs_year=2026",
    indiaImpact: "Regulatory authorization and commercial launch not applicable to this care strategy; Indian adoption or reimbursement not verified.",
    cost: "MRI, surveillance and radiotherapy cost differences in AUD and INR not reported.",
    date: "10 December 2026"
  },
  {
    id: "neonod2-sabcs-2026",
    title: "NEONOD2 reports short-term recurrence after omitting dissection for micrometastases",
    short: "NEONOD2",
    category: "Surgery and radiotherapy",
    status: "conference",
    statusLabel: "Conference-only prospective cohorts; not equivalence",
    geography: "Italy; SABCS, United States",
    cancer: "Initially node-positive breast cancer after neoadjuvant treatment",
    issue: "Omission of axillary lymph node dissection for residual sentinel-node micrometastases.",
    organization: "Corrado Tinterri, Humanitas and 27 Italian breast units",
    population: "595 enrolled, 538 assessable: 81 residual micrometastases, 346 with no residual nodes and 111 with greater residual nodal burden.",
    comparator: "Nonrandomized; both micrometastatic and node-negative groups omitted dissection. Higher residual burden group had additional axillary treatment.",
    endpoint: "Recurrence-free, locoregional recurrence-free and distant recurrence-free survival.",
    effect: "At median 25 months, any recurrence was 7/81 (8.6%), 16/346 (4.6%) and 13/111 (11.7%), respectively. The release reported no statistically significant time-to-recurrence differences; CIs not reported.",
    safety: "Comparative morbidity not reported in the public release.",
    whyMatters: "Addresses a distinct post-neoadjuvant micrometastatic setting, not POSNOC's upfront macrometastatic setting.",
    whoAffected: "Patients converted to clinically node-negative status with low-volume residual disease.",
    decisionImpact: "Hypothesis-generating for omission; no matched randomized test of dissection in micrometastatic patients.",
    evidenceStrength: "Prospective multicenter conference evidence; official AACR release.",
    limitations: "Inherently different prognostic groups, small micrometastatic cohort, short follow-up, no equivalence test.",
    nextMilestone: "Full publication and longer follow-up with morbidity and axillary events.",
    verification: "SABCS GS2-4, 10 December.",
    source: "https://www.aacr.org/about-the-aacr/newsroom/news-releases/axillary-dissection-may-be-safely-omitted-in-breast-cancer-patients-with-micrometastases-after-neoadjuvant-chemotherapy/",
    secondarySource: "https://sabcs.org/program-print/?sabcs_year=2026",
    indiaImpact: "Regulatory authorization and commercial launch not applicable to this care strategy; Indian adoption or reimbursement not verified.",
    cost: "Comparative costs in EUR and INR not reported.",
    date: "10 December 2026"
  },
  {
    id: "focal-prostate-biopsy-jama-2026",
    title: "Biopsy and clinical measures show different results after prostate focal ablation",
    short: "Prostate focal ablation follow-up",
    category: "Surveillance and outcomes",
    status: "published",
    statusLabel: "Peer-reviewed pooled prospective, nonrandomized cohorts",
    geography: "UCLA, United States",
    cancer: "Localized grade group 2-4 prostate cancer",
    issue: "MRI-guided biopsy surveillance and clinical outcomes after focal cryotherapy or high-intensity focused ultrasound.",
    organization: "UCLA Health Jonsson Comprehensive Cancer Center; Randy Tsai and investigators",
    population: "415 men in two prospective UCLA trials, treated from 2016 to 2024.",
    comparator: "Pooled nonrandomized cohorts; no whole-gland, standard-treatment or surveillance-only control.",
    endpoint: "Biopsy-defined histologic success and failure-free survival, a clinical composite.",
    effect: "First biopsy estimated histologic success 87% (95% CI 83-91%) in GG2 and 88% (82-93%) in GG3/4. By about 18 months the estimates were 48-55% across grades. Five-year clinical failure-free estimates were 84% and 70%, respectively.",
    safety: "Minor reported procedure/biopsy complications; no observed prostate cancer deaths or metastases during follow-up.",
    whyMatters: "Avoiding salvage treatment is not evidence of histologic clearance.",
    whoAffected: "Men considering or already receiving focal ablation, and urology teams.",
    decisionImpact: "Improves counseling and highlights the need to plan surveillance; does not compare the efficacy of ablation with standard care.",
    evidenceStrength: "JAMA Network Open research letter and UCLA investigator summary.",
    limitations: "Nonrandomized single center, median follow-up about three years, with modality chosen clinically.",
    nextMilestone: "Comparative prospective surveillance, functional outcomes and longer follow-up.",
    verification: "JAMA Network Open, 10 December; DOI 10.1001/jamanetworkopen.2026.48259.",
    source: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2857780",
    secondarySource: "https://www.uclahealth.org/news/release/ucla-study-offers-new-insights-measuring-success-focal",
    indiaImpact: "Indian availability and reimbursement of the specific ablation and surveillance pathways not verified; launch date not applicable.",
    cost: "Comparative procedure, biopsy and follow-up costs in USD and INR not reported.",
    date: "10 December 2026"
  },
  {
    id: "ontario-nsclc-contact-days-2026",
    title: "Ontario lung cancer study quantifies patient time spent in care",
    short: "Ontario NSCLC contact days",
    category: "Care delivery and patient burden",
    status: "published",
    statusLabel: "Peer-reviewed population cohort; observational",
    geography: "Ontario, Canada",
    cancer: "Stage IV non-small cell lung cancer",
    issue: "In-person health care contact days during systemic treatment and follow-up.",
    organization: "Arjun Gupta, Paul Nguyen, Catherine Goldie and investigators",
    population: "884 adults on systemic treatment across 15 Ontario institutions.",
    comparator: "Retrospective institutional comparison within one provincial system; no assigned intervention.",
    endpoint: "Share of remaining days with in-person health care contact.",
    effect: "Average 21%; adjusted institutional estimates ranged 18.2% to 24.0%, roughly 6 percentage points or about 25 days over mean survival of 14.1 months.",
    safety: "Intervention safety not applicable. Contact-day burden is not a direct measure of harm or avoidability.",
    whyMatters: "Counts time away from home, a care burden not captured by survival or drug costs.",
    whoAffected: "Patients with advanced lung cancer, caregivers and care delivery teams.",
    decisionImpact: "Supports auditing visit scheduling and care closer to home; does not prove that fewer visits are better.",
    evidenceStrength: "Peer-reviewed population-based study; cross-checked with accompanying editorial (not independent validation).",
    limitations: "Residual case mix, local care pathways, and limited generalizability outside Ontario; no direct patient preference assessment.",
    nextMilestone: "Local validation and prospective evaluation before changing delivery.",
    verification: "JAMA Network Open, 10 December; DOI 10.1001/jamanetworkopen.2026.48241.",
    source: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2857776",
    secondarySource: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2857783",
    indiaImpact: "No corresponding India estimate verified; launch and product availability not applicable.",
    cost: "Patient monetary costs in CAD or INR not quantified; time burden is not a price.",
    date: "10 December 2026"
  },
  {
    id: "othar-india-sabcs-2026",
    title: "India-led OTHAR tests one-week versus three-week breast radiotherapy",
    short: "OTHAR",
    category: "Surgery and radiotherapy",
    status: "conference",
    statusLabel: "Watchlist: official conference presentation; results not verified",
    geography: "AIIMS New Delhi, India; SABCS, United States",
    cancer: "Breast cancer after surgery",
    issue: "Compare shorter adjuvant radiotherapy schedules.",
    organization: "Supriya Mallick, National Cancer Institute, AIIMS New Delhi",
    population: "Patients receiving adjuvant breast radiotherapy; detailed eligibility and sample size not verified from the public program.",
    comparator: "Randomized Phase III noninferiority trial: one week vs three weeks.",
    endpoint: "Early outcomes and acute toxicity listed for this presentation; precise endpoint definition and margin not verified.",
    effect: "Effect sizes and CIs not verified.",
    safety: "Acute toxicity results not verified; late toxicity and disease control require follow-up.",
    whyMatters: "A shorter schedule could reduce travel and machine demand if efficacy and safety are maintained; this is an inference.",
    whoAffected: "Indian patients needing adjuvant breast radiotherapy, families and radiation centers.",
    decisionImpact: "Prioritize follow-up of results; no adoption or noninferiority conclusion.",
    evidenceStrength: "Official conference program confirms scope and timing, not results.",
    limitations: "No accessible quantitative abstract or full report verified at cutoff.",
    nextMilestone: "Obtain RF6-6 abstract/slides and protocol; then check late toxicity and disease control.",
    verification: "SABCS RF6-6, 10 December CST (11 December IST before cutoff).",
    source: "https://sabcs.org/program-print/?sabcs_year=2026",
    indiaImpact: "India-led study; incremental availability or reimbursement changes not verified, and product launch is not applicable.",
    cost: "Original-currency INR treatment and travel costs not reported.",
    date: "10 December 2026 CST / 11 December IST"
  },
  {
    id: "dyamond-screening-sabcs-2026",
    title: "DYAMOND evaluates FAST MRI at first breast screening in average-density breasts",
    short: "DYAMOND",
    category: "Screening and diagnostics",
    status: "conference",
    statusLabel: "Watchlist: interim presentation; detection results not verified",
    geography: "United Kingdom; SABCS, United States",
    cancer: "Breast cancer screening",
    issue: "Short breast MRI protocol after a first screening mammogram that did not show cancer.",
    organization: "Lyn Isobel Jones and the UK DYAMOND study team",
    population: "First-round screening participants with average breast density; interim denominators not verified.",
    comparator: "Prospective screening study assessing supplemental MRI after mammography; not a randomized mortality comparison.",
    endpoint: "Additional cancers detected by FAST MRI; false positives and downstream procedures important for interpretation.",
    effect: "Detection yield and CIs not verified.",
    safety: "Recall, biopsy and contrast-related events not verified from the public program.",
    whyMatters: "Could identify a group in whom additional imaging merits further screening trials.",
    whoAffected: "People attending a first screening round, breast radiology teams and screening programs.",
    decisionImpact: "No basis for population adoption until detection, harms and resource use are assessed.",
    evidenceStrength: "Official conference presentation listing and prospective registry.",
    limitations: "Interim detection alone cannot establish net screening benefit or generalizability to other health systems.",
    nextMilestone: "Obtain RF5-1 data on additional invasive cancer detection, recalls and biopsies.",
    verification: "SABCS RF5-1, 10 December CST (11 December IST); ISRCTN74193022.",
    source: "https://sabcs.org/program-print/?sabcs_year=2026",
    secondarySource: "https://www.isrctn.com/ISRCTN74193022",
    indiaImpact: "No India program adoption verified; a commercial launch is not applicable.",
    cost: "Screening costs in GBP and INR not reported.",
    date: "10 December 2026 CST / 11 December IST"
  },
  {
    id: "optitrop-breast03-ne-del-2026",
    title: "OptiTROP-Breast03 improves first-line PFS; survival remains immature",
    short: "OptiTROP-Breast03",
    category: "Phase III randomized evidence",
    status: "published",
    statusLabel: "Peer-reviewed interim Phase III; no proven overall survival benefit",
    geography: "71 centers in China; SABCS, United States",
    date: "9 December 2026",
    cancer: "Unresectable recurrent or metastatic triple-negative breast cancer (TNBC)",
    issue: "Sacituzumab tirumotecan (sac-TMT) in first-line advanced disease.",
    organization: "Sichuan Kelun-Biotech; Fudan and multicenter investigators",
    population: "537 randomized; PD-L1 CPS below 10 or prior PD-(L)1 therapy in early disease; nearly all had CPS below 10.",
    comparator: "Open-label, 1:1 Phase III versus investigator-choice chemotherapy.",
    endpoint: "Central-review progression-free survival (PFS) and overall survival (OS).",
    effect: "Median PFS 12.1 vs 6.0 months, HR 0.41 (95% CI 0.32-0.52). Interim OS had 97 of 287 planned deaths and did not cross the efficacy boundary.",
    safety: "Grade 3 or higher adverse events 53.6% vs 56.3%. Treatment-related ocular-surface events in 31.5% with sac-TMT, including one grade 3 event.",
    whyMatters: "A randomized PFS benefit is relevant where first-line immunotherapy is not appropriate, but cannot rank competing ADCs.",
    whoAffected: "Advanced TNBC patients, particularly those with low CPS, and oncology teams.",
    decisionImpact: "Supports regulatory and sequencing evaluation. The sponsor reports China priority review for this indication, not approval; other uses are separate.",
    evidenceStrength: "NEJM publication, AACR congress release and trial registration.",
    limitations: "Open-label China-only study; sparse evidence after prior immunotherapy, immature OS, and no head-to-head comparison with other ADCs.",
    nextMilestone: "Mature OS, external applicability and regulatory decisions.",
    verification: "9 December publication and SABCS GS1-8; NCT06279364.",
    source: "https://doi.org/10.1056/NEJMoa2611997",
    secondarySource: "https://www.aacr.org/about-the-aacr/newsroom/news-releases/first-line-sacituzumab-tirumotecan-outperformed-chemotherapy-for-triple-negative-breast-cancer-in-optitrop-breast03-clinical-trial/",
    indiaImpact: "India authorization and commercial access for this use not verified; no official India launch date found.",
    cost: "Official original-currency and INR prices for this use not verified."
  },
  {
    id: "s1418-br006-negative-sabcs-2026",
    title: "Adjuvant-only pembrolizumab misses invasive disease-free survival endpoints",
    short: "SWOG S1418 / BR006",
    category: "Negative Phase III treatment evidence",
    status: "negative",
    statusLabel: "Conference-only Phase III; both primary analyses missed thresholds",
    geography: "U.S.-led SWOG and NRG; SABCS, United States",
    date: "9 December 2026",
    cancer: "Residual triple-negative breast cancer after neoadjuvant chemotherapy",
    issue: "Postoperative pembrolizumab for patients who had no neoadjuvant pembrolizumab.",
    organization: "SWOG, NRG Oncology and trial investigators",
    population: "1,195 randomized; 1,108 analyzed, including 587 with residual-tumor PD-L1 CPS at least 10. Residual tumor at least 1 cm and/or positive nodes; prior capecitabine permitted.",
    comparator: "Randomized open-label Phase III; one year of pembrolizumab versus observation.",
    endpoint: "Invasive disease-free survival (IDFS) in the CPS at least 10 and overall populations; OS secondary.",
    effect: "IDFS HR 0.79 (95% CI 0.60-1.04; P=.0476) in CPS at least 10, missing .015 threshold; overall HR 0.92 (0.76-1.11). Overall OS HR 1.02 (0.83-1.27).",
    safety: "Immune-related adverse events 52% vs 2%; grade 3 in 9% and grade 4 in 0.7% with pembrolizumab; 19% discontinued for toxicity.",
    whyMatters: "Distinguishes starting immunotherapy after surgery from the approved perioperative strategy.",
    whoAffected: "Patients with residual disease after chemotherapy without preoperative immunotherapy.",
    decisionImpact: "Does not support routine adjuvant-only initiation in this setting and does not test omitting the postoperative portion of KEYNOTE-522.",
    evidenceStrength: "Conference outcomes cross-checked with presenter discussion and SWOG protocol.",
    limitations: "Time-driven analysis; planned event count was not reached in the PD-L1-positive cohort. Not equivalence.",
    nextMilestone: "Peer-reviewed results and studies testing modern perioperative de-escalation.",
    verification: "SABCS GS1-4, 9 December; NCT02954874.",
    source: "https://www.onclive.com/view/adjuvant-pembrolizumab-does-not-significantly-improve-idfs-in-tnbc-with-residual-disease",
    secondarySource: "https://www.swog.org/clinical-trials/s1418br006",
    indiaImpact: "India authorization and commercial access for this use not verified; no official India launch date found.",
    cost: "Official original-currency and INR prices for this use not verified."
  },
  {
    id: "vinblastine-us-supply-dec-2026",
    title: "U.S. vinblastine shortage persists; supplier estimates January release",
    short: "Vinblastine supply update",
    category: "Oncology supply and care delivery",
    status: "systems",
    statusLabel: "Dated ASHP supply update; not a new shortage",
    geography: "United States",
    date: "8 December 2026",
    cancer: "Cross-cutting; vinblastine-containing cancer regimens including Hodgkin lymphoma",
    issue: "ASHP lists Fresenius Kabi 1 mg/mL 10 mL multidose vials on back order due to manufacturing delays; no presentation available in the bulletin.",
    organization: "Fresenius Kabi USA; ASHP and University of Utah Drug Information Service",
    population: "Patients whose planned regimens contain vinblastine, oncology pharmacies and procurement teams.",
    comparator: "Not applicable; operational supply report.",
    endpoint: "Product availability and estimated supplier release date; no clinical endpoint.",
    effect: "ASHP lists one U.S. supplier and a supplier estimate of mid- to late January 2027. ASHP first listed this episode in October 2026.",
    safety: "Not a new safety or recall finding; patient outcomes and rates of treatment disruption not reported.",
    whyMatters: "Supply constraints can affect planning and continuity of multi-cycle treatment.",
    whoAffected: "U.S. oncology pharmacies and teams with planned or ongoing vinblastine regimens.",
    decisionImpact: "Verify local inventory and follow institutional shortage procedures; release estimate does not guarantee availability.",
    evidenceStrength: "Updated ASHP specialist bulletin; earlier manufacturer report corroborates the back order.",
    limitations: "U.S.-specific; hospital stock, allocation and actual resupply not verified.",
    nextMilestone: "Confirmed wholesaler availability and subsequent ASHP updates.",
    verification: "8 December U.S. bulletin; earlier manufacturer list is supporting context, not confirmation of the updated date.",
    source: "https://www.ashp.org/drug-shortages/current-shortages/drug-shortage-detail.aspx?id=1261",
    secondarySource: "https://www.fresenius-kabi.com/content/dam/fresenius-kabi/us/documents/resource-center/par/Product-Availability.pdf#page=19",
    indiaImpact: "No comparable India shortage, stock change or procurement action verified. India launch is not applicable.",
    cost: "USD acquisition cost, INR price and shortage-related pricing changes not reported."
  },
  {
    id: "eocrc-presentation-jama-2026",
    title: "Younger colorectal cancer cases show different presenting symptoms",
    short: "Early-onset colorectal presentation",
    category: "Diagnostic pathways and data methods",
    status: "published",
    statusLabel: "Peer-reviewed retrospective single-center cohort",
    geography: "MD Anderson Cancer Center, United States",
    date: "9 December 2026",
    cancer: "Colorectal cancer",
    issue: "Retrospective record review using an LLM validated against manual chart review to classify presentation and symptoms.",
    organization: "Correa Cautino and colleagues; MD Anderson–led study",
    population: "More than 40,000 patients diagnosed in 1990-2025; early onset defined as age under 50.",
    comparator: "Early- versus later-onset diagnoses; observational, not an intervention.",
    endpoint: "Diagnostic presentation and recorded symptoms.",
    effect: "Screen-detected 3.2% vs 12.2%, OR 0.24 (95% CI 0.21-0.27). Pain OR 1.49 (1.41-1.57); bleeding OR 1.25 (1.19-1.32). When screen-detected cases were excluded, symptomatic presentation OR was 1.00 (0.95-1.06) and emergency presentation OR 1.08 (1.01-1.14).",
    safety: "Not applicable: no assigned intervention, harm comparison or clinical deployment of the model studied.",
    whyMatters: "The sensitivity analysis separates age-associated symptom patterns from differences in how cancers were detected.",
    whoAffected: "Younger patients with concerning symptoms and clinicians designing referral pathways.",
    decisionImpact: "Supports reviewing symptom recognition and referral; does not test screening ages or validate a diagnostic tool.",
    evidenceStrength: "Peer-reviewed clinical cohort with manual extraction validation; no independent external replication found.",
    limitations: "Referral-center selection, incomplete records, changing practice over decades and possible misclassification.",
    nextMilestone: "External validation and prospective pathway evaluation.",
    verification: "JAMA Network Open, 9 December; journal issue confirms date.",
    source: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2857723",
    secondarySource: "https://jamanetwork.com/journals/jamanetworkopen/currentissue",
    indiaImpact: "India applicability and model performance not verified; no India screening policy change. Product launch not applicable.",
    cost: "No patient price or INR cost-effectiveness estimate; operating-cost figures in the paper are not clinical charges."
  },
  {
    id: "thyroid-pregnancy-survival-2026",
    title: "Thyroid cancer cohort finds no clear increase in disease-specific mortality after pregnancy",
    short: "Thyroid cancer and pregnancy",
    category: "Survivorship and reproductive counseling",
    status: "published",
    statusLabel: "Peer-reviewed registry cohort; observational, not proof of safety in all patients",
    geography: "Seven U.S. SEER states",
    date: "9 December 2026",
    cancer: "Differentiated or medullary thyroid cancer",
    issue: "Linked registry and vital records evaluated pregnancy and mortality, including time-varying analysis.",
    organization: "Toloza and colleagues; NIH and participating registry teams.",
    population: "17,769 women aged 20-49 at diagnosis, 1989-2018.",
    comparator: "Documented postdiagnosis pregnancy versus no postdiagnosis pregnancy; no assigned intervention.",
    endpoint: "All-cause and thyroid cancer-specific mortality.",
    effect: "Postdiagnosis pregnancy adjusted HR 0.59 (95% CI 0.40-0.89) for all-cause mortality and 0.63 (0.20-2.03) for cancer-specific mortality.",
    safety: "No intervention safety experiment. Cancer-specific estimate is imprecise; obstetric safety and recurrence are not established by these endpoints.",
    whyMatters: "Provides counseling evidence for a common survivorship decision.",
    whoAffected: "Mainly clinically stable reproductive-age survivors with differentiated thyroid cancer.",
    decisionImpact: "Informs individualized counseling; no claim that pregnancy improves survival or is safe in advanced or persistent disease.",
    evidenceStrength: "Peer-reviewed population-based cohort; independent replication not verified.",
    limitations: "Healthy-mother selection, residual confounding, sparse thyroid cancer deaths and limited generalizability to medullary or advanced disease.",
    nextMilestone: "Independent cohorts with treatment and recurrence details.",
    verification: "JAMA Network Open publication and issue listing on 9 December.",
    source: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2857728",
    secondarySource: "https://jamanetwork.com/journals/jamanetworkopen/currentissue",
    indiaImpact: "No India cohort or policy change; launch not applicable.",
    cost: "Not applicable; no priced intervention."
  },
  {
    id: "neotract-sabcs-2026",
    title: "NeoTRACT tests anthracycline omission in selected early TNBC",
    short: "NeoTRACT de-escalation",
    category: "Biomarker-guided de-escalation",
    status: "conference",
    statusLabel: "Single-arm Phase II conference results",
    geography: "United States; SABCS, San Antonio",
    date: "9 December 2026",
    cancer: "Stage I-III triple-negative breast cancer",
    issue: "Neoadjuvant chemoimmunotherapy adapted to stromal lymphocyte enrichment and imaging response.",
    organization: "University of Kansas Medical Center and study investigators.",
    population: "137 participants assigned to high, intermediate or low lymphocyte-enrichment cohorts; regimen duration and anthracycline exposure depended on response and cohort.",
    comparator: "Prospective nonrandomized Phase II; not a direct comparison with standard perioperative therapy.",
    endpoint: "Pathologic complete response (pCR) and three-year event-free survival (EFS).",
    effect: "High/intermediate/low cohorts: pCR 71%/55%/37%; estimated three-year EFS 95%/89%/87%. No CI in AACR release.",
    safety: "High-grade toxicity 24% in high vs 40% in low group; not a randomized safety contrast.",
    whyMatters: "Tests whether some patients can avoid anthracyclines without compromising outcomes.",
    whoAffected: "Patients with early TNBC and teams evaluating tailored neoadjuvant treatment.",
    decisionImpact: "Supports a comparative trial; not evidence to omit anthracyclines in routine care.",
    evidenceStrength: "AACR results and NCI trial listing; presenter interview cross-check.",
    limitations: "Groups differ by baseline prognosis and treatment received; estimates cannot establish regimen equivalence.",
    nextMilestone: "Randomized external validation, long-term EFS and assay reproducibility.",
    verification: "SABCS GS1-6; trial NCT05645380.",
    source: "https://www.aacr.org/about-the-aacr/newsroom/news-releases/skipping-anthracycline-based-chemoimmunotherapy-may-be-an-option-for-some-patients-with-triple-negative-breast-cancer/",
    secondarySource: "https://www.cancer.gov/research/participate/clinical-trials-search/v?id=NCI-2023-00467",
    indiaImpact: "India authorization and commercial access for this use not verified; no official India launch date found.",
    cost: "Official original-currency and INR prices for this use not verified."
  },
  {
    id: "bctop-tn01-famitinib-sabcs-2026",
    title: "BCTOP-T-N01 improves pathologic response but increases discontinuation",
    short: "Famitinib neoadjuvant trial",
    category: "Neoadjuvant randomized evidence",
    status: "conference",
    statusLabel: "Phase III conference pCR; survival not established",
    geography: "China study; SABCS, United States",
    date: "9 December 2026",
    cancer: "Stage II-III TNBC",
    issue: "Added famitinib to neoadjuvant camrelizumab, nab-paclitaxel and carboplatin.",
    organization: "BCTOP-T-N01 investigators; Jiangsu Hengrui drug developer.",
    population: "429 randomized patients: 214 with famitinib and 215 control.",
    comparator: "Phase III randomization to the common regimen with or without famitinib.",
    endpoint: "Total pathologic complete response (pCR); longer-term outcomes pending.",
    effect: "pCR 65.9% vs 54.4%, absolute difference 11.5 percentage points (95% CI 2.3-20.7).",
    safety: "Grade 3 or higher treatment-related adverse events 92.5% vs 89.3%; treatment-related discontinuation 24.8% vs 13.5%. No treatment-related deaths reported.",
    whyMatters: "More pathologic responses came with greater treatment discontinuation; both matter for regimen evaluation.",
    whoAffected: "Patients with stage II-III TNBC and neoadjuvant oncology teams.",
    decisionImpact: "Not a survival result, approval or comparison against other perioperative regimens.",
    evidenceStrength: "Conference coverage cross-checked with the official program and registry.",
    limitations: "Surrogate endpoint and conference-only data; geographically limited.",
    nextMilestone: "Mature event-free survival, fuller toxicity reporting and peer review.",
    verification: "SABCS General Session 1; registry NCT05999149.",
    source: "https://www.onclive.com/view/neoadjuvant-famitinib-plus-camrelizumab-chemo-improves-pcr-rate-in-stage-ii-iii-tnbc",
    secondarySource: "https://clinicaltrials.gov/study/NCT05999149",
    indiaImpact: "India authorization and commercial access for this use not verified; no official India launch date found.",
    cost: "Official original-currency and INR prices for this use not verified."
  },
  {
    id: "ataraxis-ctx-tailorx-sabcs-2026",
    title: "AI classifier identifies a retrospective chemotherapy-benefit subgroup",
    short: "Ataraxis CTX / TAILORx",
    category: "Diagnostic biomarker and treatment selection",
    status: "conference",
    statusLabel: "Conference-only archived-specimen analysis; not a prospective decision trial",
    geography: "TAILORx trial samples; reported at SABCS, United States",
    date: "9 December 2026",
    cancer: "Node-negative HR-positive, HER2-negative early breast cancer",
    issue: "Ataraxis Breast CTX estimated recurrence risk and chemotherapy benefit from pathology and clinical features.",
    organization: "Ataraxis AI and Chan and colleagues; parent TAILORx trial led by ECOG-ACRIN.",
    population: "4,515 with intermediate Oncotype DX recurrence scores (11-25); 478 classified as CTX high risk.",
    comparator: "Prospective-retrospective analysis of randomized parent-trial treatment; not randomized assignment to a CTX-guided strategy.",
    endpoint: "Disease-free interval and estimated chemotherapy benefit in a model-defined subgroup.",
    effect: "In 478 CTX-high cases, chemotherapy plus endocrine therapy vs endocrine therapy alone yielded disease-free interval HR 0.53 (95% CI 0.31-0.91); n=221 vs 257.",
    safety: "Test-guided treatment harms, false classifications and avoidable toxicity not evaluated prospectively.",
    whyMatters: "Could refine benefit estimates, but acting on a retrospective classifier can also expose patients to unnecessary chemotherapy.",
    whoAffected: "Node-negative patients near an adjuvant chemotherapy decision and diagnostic teams.",
    decisionImpact: "No validated replacement for Oncotype DX or proof of benefit from CTX-guided decisions.",
    evidenceStrength: "AACR conference release with estimates from archived specimens in a randomized parent trial.",
    limitations: "Model subgroup analysis; external calibration, prospective clinical utility and regulatory status not verified.",
    nextMilestone: "Independent validation and prospective decision-impact studies.",
    verification: "AACR SABCS press program and TAILORx NCT00310180.",
    source: "https://www.aacr.org/about-the-aacr/newsroom/news-releases/an-ai-model-may-improve-treatment-selection-for-intermediate-risk-hr-positive-her2-negative-breast-cancer/",
    secondarySource: "https://clinicaltrials.gov/study/NCT00310180",
    indiaImpact: "India authorization and commercial access for this use not verified; no official India launch date found.",
    cost: "Official original-currency and INR prices for this use not verified."
  },
  {
    id: "harmony-pam50-sabcs-2026",
    title: "PAM50 disclosure changed planned treatment in HARMONY",
    short: "HARMONY molecular subtyping",
    category: "Diagnostic implementation",
    status: "conference",
    statusLabel: "Prospective observational decision impact; no outcome benefit established",
    geography: "U.S. multicenter consortium; SABCS, San Antonio",
    date: "9 December 2026",
    cancer: "Metastatic breast cancer",
    issue: "HARMONY evaluated clinical/molecular subtype differences and surveyed clinicians before and after PAM50 result disclosure.",
    organization: "Translational Breast Cancer Research Consortium and Abdou and colleagues.",
    population: "379 enrolled across clinical subtypes; 314 evaluable primary and 219 metastatic specimens for discordance.",
    comparator: "Prospective nonrandomized study; within-physician before/after plans, not a control-arm comparison.",
    endpoint: "Clinical-molecular incongruence and next-line treatment-plan change.",
    effect: "Metastatic discordance 21.0% (46/219; 95% CI 15.8-27.0); planned second-line treatment changed in 25.6% (95% CI 21.1-30.5).",
    safety: "Clinical benefit, harms and safety of changing treatment because of PAM50 were not established.",
    whyMatters: "Separates the effect of diagnostic information on decisions from any effect on patient outcomes.",
    whoAffected: "People with metastatic breast cancer and teams evaluating tumor profiling.",
    decisionImpact: "Not a basis to substitute molecular for standard receptor testing or to choose an unproven therapy.",
    evidenceStrength: "Official SABCS abstract and consortium protocol.",
    limitations: "Treatment changes were plans; observational survival associations are not evidence of clinical benefit from testing.",
    nextMilestone: "Prospective controlled outcome and implementation data.",
    verification: "SABCS Rapid Fire 3, December 9; TBCRC 072 / NCT03769415.",
    source: "https://sabcs.org/events/2026/rapid-fire-3-2/",
    secondarySource: "https://www.tbcrc.org/node/321",
    indiaImpact: "India authorization and commercial access for this use not verified; no official India launch date found.",
    cost: "Official original-currency and INR prices for this use not verified."
  },
  {
    date: "8 December 2026",
    id: "ascent-07-sabcs-2026-os",
    title: "ASCENT-07 follow-up does not establish a survival benefit",
    short: "ASCENT-07 exploratory survival",
    category: "Randomized treatment evidence",
    status: "negative",
    statusLabel: "Phase III primary PFS endpoint missed; updated survival is exploratory",
    geography: "Multinational study; presented in San Antonio, United States",
    cancer: "HR-positive, HER2-negative unresectable locally advanced or metastatic breast cancer",
    issue: "Updated ASCENT-07 analysis of sacituzumab govitecan versus physician's choice of chemotherapy after endocrine therapy.",
    organization: "Gilead Sciences and ASCENT-07 investigators",
    population: "690 randomized patients eligible for their first chemotherapy for advanced disease after endocrine therapy.",
    comparator: "Open-label Phase III, 2:1 randomization; sacituzumab govitecan versus physician's choice of chemotherapy.",
    endpoint: "Primary endpoint was PFS by blinded independent central review; overall survival fell outside formal hierarchical testing after PFS missed.",
    effect: "At 46% maturity, median OS 31.0 vs 27.1 months, HR 0.88 (95% CI 0.70-1.11). Updated central-review PFS 8.3 vs 8.2 months, HR 0.86 (0.71-1.05); descriptive, not a positive primary result.",
    safety: "Grade 3 or higher neutropenia 56% versus 21%; investigators reported no new safety signals.",
    whyMatters: "Preserves the failed endpoint and uncertainty when weighing whether to move this ADC earlier in treatment.",
    whoAffected: "Advanced breast cancer patients after endocrine therapy and their treatment teams.",
    decisionImpact: "Does not establish survival superiority or justify an earlier-line indication. Existing indications are separate.",
    evidenceStrength: "Official SABCS session and registered design; numerical follow-up transcribed from specialist reporting of the presentation.",
    limitations: "Conference-only, open-label trial, immature OS and differences in subsequent treatment; no formal OS inference.",
    indiaImpact: "No Indian label expansion or availability for this earlier-line use verified; no official India launch date found.",
    cost: "No verified original-currency or INR cost for this earlier-line use.",
    nextMilestone: "Mature survival follow-up and full analysis publication.",
    verification: "SABCS RF2-1, 8 December 17:30-18:30 CST session, ended 9 December 06:00 IST; corroborated with NCT05840211.",
    source: "https://www.cancernetwork.com/view/sacituzumab-govitecan-shows-numerical-os-gain-in-hr-her2-breast-cancer",
    secondarySource: "https://clinicaltrials.gov/study/NCT05840211"
  },
  {
    date: "8 December 2026",
    id: "alx2004-phase1-safety-2026",
    title: "ALX2004 dose escalation reports activity and two treatment-related deaths",
    short: "ALX2004 early safety",
    category: "Early-phase safety and dose finding",
    status: "conference",
    statusLabel: "Sponsor release only; first-in-human, investigational",
    geography: "United States multicenter trial",
    cancer: "Advanced EGFR-expressing lung, head and neck, esophageal and other solid tumors",
    issue: "ALX Oncology reported initial dose-escalation data for investigational ALX2004.",
    organization: "ALX Oncology and study investigators",
    population: "40 patients in the safety dataset; 19 response-evaluable patients at selected doses in lung, head and neck or esophageal cohorts, median fourth-line setting.",
    comparator: "Open-label Phase I dose escalation, no control.",
    endpoint: "Safety, dose-limiting toxicity and preliminary objective response.",
    effect: "Confirmed ORR 42% (8/19) in the selected analysis; 47% (9/19) including an unconfirmed response. All responses were in squamous histology; no CI or mature survival reported.",
    safety: "Grade 3 or higher neutrophil-count decrease 48%; two treatment-related deaths, one with neutropenia and sepsis and the other reported as abdominal pain. Most dose-limiting toxicities occurred at the highest reported dose.",
    whyMatters: "The fatal events and substantial hematologic toxicity are important to interpretation of early activity and dose selection.",
    whoAffected: "Trial participants with advanced solid tumors, investigators and safety monitors.",
    decisionImpact: "Supports close scrutiny of safety and dose optimization, not routine use.",
    evidenceStrength: "Sponsor release confirms the reported counts; study registry corroborates design, not the outcomes.",
    limitations: "Selected efficacy subset, heterogeneous tumors and exposure, no comparator, immature follow-up.",
    indiaImpact: "India authorization and commercial availability not verified; no official launch date found.",
    cost: "No verified commercial price in original currency or INR.",
    nextMilestone: "Dose-specific safety, confirmation of responses and recommended dose; sponsor expects updated data in H2 2027.",
    verification: "Sponsor readout and webinar on 8 December; NCT07085091 checked.",
    source: "https://ir.alxoncology.com/news-releases/news-release-details/alx-oncology-announces-promising-data-phase-1-dose-escalation",
    secondarySource: "https://clinicaltrials.gov/study/NCT07085091"
  },
  {
    date: "8 December 2026",
    id: "monaleesa-pooled-qol-2026",
    title: "Pooled MONALEESA analysis finds later quality-of-life deterioration",
    short: "Ribociclib quality of life",
    category: "Patient-reported outcomes",
    status: "published",
    statusLabel: "Peer-reviewed secondary pooled analysis",
    geography: "Multinational Phase III MONALEESA program",
    cancer: "HR-positive, HER2-negative advanced breast cancer",
    issue: "Pooled analysis of patient-reported outcomes from MONALEESA-2, -3 and -7, focusing on first-line therapy.",
    organization: "Fasching and colleagues; Novartis-sponsored parent trials.",
    population: "1,528 first-line patients across premenopausal, perimenopausal and postmenopausal groups; tamoxifen cohort excluded.",
    comparator: "Ribociclib plus endocrine therapy versus placebo plus endocrine therapy, pooled across three randomized Phase III trials.",
    endpoint: "Time to definitive deterioration in QLQ-C30 global health status, functioning and symptoms; death could count toward deterioration.",
    effect: "Global health status deterioration: 47.9 vs 40.2 months, HR 0.81 (95% CI 0.68-0.96). Physical functioning HR 0.86 (0.71-1.04); social functioning HR 0.97 (0.80-1.19). Both arms maintained mean global health scores.",
    safety: "Not a new comparative safety analysis. Quality-of-life preservation does not imply absence of adverse effects or replace routine monitoring.",
    whyMatters: "Adds patient-reported evidence to an existing treatment choice, beyond tumor response and survival.",
    whoAffected: "People receiving first-line endocrine-based therapy for advanced disease and clinicians discussing symptom burden.",
    decisionImpact: "Can inform shared decisions and monitoring; does not establish superiority over other CDK4/6 inhibitors or change authorization.",
    evidenceStrength: "Peer-reviewed secondary analysis of randomized data; independent journal commentary discusses clinical interpretation.",
    limitations: "Different trial populations, endocrine backbones and follow-up schedules; subgroup analyses were not adjusted for multiple testing.",
    indiaImpact: "CDSCO hosts Indian prescribing information for ribociclib in advanced breast cancer. No new India access, reimbursement or launch action.",
    cost: "Current verified original-currency and INR regimen prices not established by this publication.",
    nextMilestone: "Further comparative patient-reported outcomes and implementation data.",
    verification: "JAMA Network release dated 8 December 11:00 EST. CDSCO India label confirms existing use.",
    source: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2857573",
    secondarySource: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2857576"
  },
  {
    date: "8 December 2026",
    id: "ariadne-sabcs-2026-initial",
    title: "ARIADNE: lower pathologic response with trastuzumab deruxtecan alone",
    short: "ARIADNE first analysis",
    category: "Neoadjuvant strategy and biomarkers",
    status: "conference",
    statusLabel: "Phase IIb initial pre-amendment cohort; conference only",
    geography: "Sweden and Norway; presented in San Antonio, United States",
    cancer: "Early HER2-positive breast cancer",
    issue: "First ARIADNE analysis examined chemotherapy-based and ADC-based neoadjuvant strategies with subtype-guided later treatment.",
    organization: "Academic ARIADNE investigators led by Theodoros Foukakis.",
    population: "117 randomized patients at 11 sites before the February 2026 amendment; 87 had HER2-enriched tumors.",
    comparator: "Open-label Phase IIb; initial TCHP (taxane, carboplatin, trastuzumab, pertuzumab) versus T-DXd; later treatment depended on intrinsic subtype.",
    endpoint: "Locally assessed pathologic complete response in HER2-enriched disease; adverse events.",
    effect: "HER2-enriched pCR: 77.3% with TCHP versus 51.2% with T-DXd alone, +26.1 percentage points (95% CI 6.0-43.6). Overall intention-to-treat pCR 65.5% versus 47.5%, +18.1 points (95% CI 0.1-34.4).",
    safety: "Grade 3-4 adverse events 52.6% versus 27.1%, respectively; no survival evidence from this readout.",
    whyMatters: "Defines a response-toxicity trade-off for substitution with T-DXd alone in this specific cohort.",
    whoAffected: "Patients with early HER2-positive breast cancer and neoadjuvant trial teams.",
    decisionImpact: "Does not support replacing TCHP with this monotherapy protocol. Amended strategy combining T-DXd followed by THP is separate.",
    evidenceStrength: "Official SABCS slot and peer-reviewed protocol; estimates reported from the conference presentation, not yet peer-reviewed results.",
    limitations: "Small open-label pre-amendment cohort; pCR is not a survival result. No generalization to other sequences or indications.",
    indiaImpact: "India authorization for this investigational strategy not verified; no official launch date found.",
    cost: "No verified original-currency or INR regimen cost for this strategy.",
    nextMilestone: "Amended-cohort results and mature survival and safety.",
    verification: "SABCS RF1-5, 8 December 16:30-17:30 CST; protocol and NCT05900206 cross-check.",
    source: "https://www.hmpgloballearningnetwork.com/site/onc/news/ariadne-evaluates-subtype-guided-neoadjuvant-therapy-her2-positive-breast-cancer",
    secondarySource: "https://clinicaltrials.gov/study/NCT05900206"
  },
  {
    date: "8 December 2026",
    id: "ebctcg-trastuzumab-duration-sabcs-2026",
    title: "Six versus twelve months of trastuzumab: recurrence trade-off remains uncertain",
    short: "Trastuzumab duration",
    category: "Treatment duration and affordability",
    status: "conference",
    statusLabel: "Conference-only individual-participant meta-analysis",
    geography: "International randomized trial evidence; presented in San Antonio, United States",
    cancer: "Early HER2-positive breast cancer",
    issue: "EBCTCG assessed adjuvant trastuzumab duration from the point at which shorter and longer schedules diverged.",
    organization: "Early Breast Cancer Trialists' Collaborative Group; Oxford-based presenter Robert Hills.",
    population: "Six-versus-twelve-month analysis included 7,965 participants across three trials; all received chemotherapy.",
    comparator: "Landmark individual-participant meta-analysis of randomized trials; 12 months versus 6 months.",
    endpoint: "Distant recurrence and breast cancer mortality; local or distant recurrence as a secondary outcome.",
    effect: "Five-year distant recurrence 9.7% vs 11.1% (12 vs 6 months), rate ratio 0.89 (95% CI 0.78-1.02); breast cancer mortality rate ratio 0.91 (0.78-1.07). First two years distant recurrence rate ratio 0.77 (0.63-0.94); time-period analysis.",
    safety: "Participant-level nonfatal toxicity and QoL data unavailable; no clear non-breast cancer mortality difference, with small numbers.",
    whyMatters: "Shorter treatment could reduce visits and spending, but non-significance does not prove equivalence and absolute risk differs by patient.",
    whoAffected: "Patients with early HER2-positive disease, especially where treatment burden and access constrain duration.",
    decisionImpact: "Supports individualized discussion of absolute recurrence risk and monitoring; no new guidance or change to standard duration established.",
    evidenceStrength: "Official conference agenda and presenter interview; numerical estimates from specialist conference coverage.",
    limitations: "Conference-only landmark analysis; confidence intervals allow no difference or a clinically meaningful benefit. Not an India-specific cost study.",
    indiaImpact: "No Indian policy or coverage change verified; India-specific practice and affordability impacts are not measured.",
    cost: "No verified regimen price or savings in original currency or INR for this analysis.",
    nextMilestone: "Full meta-analysis, long-term toxicity evidence and any formal guideline review.",
    verification: "SABCS RF1-4, 8 December 16:30-17:30 CST; checked presenter interview against the official program.",
    source: "https://www.hmpgloballearningnetwork.com/site/onc/videos/recurrence-outcomes-6-vs-12-months-adjuvant-trastuzumab-early-stage-her2-positive",
    secondarySource: "https://sabcs.org/program-print/?sabcs_year=2026"
  },
  {
    date: "8 December 2026",
    id: "op3136-olema-phase1-2026",
    title: "Olema reports preliminary OP-3136 breast cancer cohort activity",
    short: "OP-3136 early cohorts",
    category: "Early-phase endocrine combinations",
    status: "conference",
    statusLabel: "Sponsor disclosure before scheduled posters; investigational",
    geography: "Multicenter development program; sponsor release in the United States",
    cancer: "ER-positive, HER2-negative advanced or metastatic breast cancer",
    issue: "Olema shared updated OP-3136 monotherapy and preliminary fulvestrant combination results ahead of SABCS posters.",
    organization: "Olema Oncology",
    population: "Previously treated advanced breast cancer patients in evaluable monotherapy and fulvestrant cohorts.",
    comparator: "Open-label Phase I; separate cohorts, no randomized comparison.",
    endpoint: "Safety, dose finding and preliminary tumor response.",
    effect: "Reported ORR including unconfirmed responses: 12.5% with monotherapy (3 partial responses, 1 confirmed) and 27.8% with fulvestrant (5 partial responses, 2 confirmed); no confidence intervals or mature survival.",
    safety: "Across the cohorts, dysgeusia 87%, anemia and neutropenia each 41%; no dose-limiting toxicities or grade 5 treatment-related events reported.",
    whyMatters: "Provides an early view of toxicity and response for a new mechanism in endocrine-resistant disease.",
    whoAffected: "Advanced breast cancer trial participants and clinical research teams.",
    decisionImpact: "Does not establish combination benefit or support routine prescribing.",
    evidenceStrength: "Press-release-only cohort results; registry corroborates the protocol.",
    limitations: "Small, noncomparative cohorts; most responses counted in headline ORRs remain unconfirmed in this disclosure.",
    indiaImpact: "India authorization and commercial availability not verified; no official launch date found.",
    cost: "Original-currency and INR prices not reported.",
    nextMilestone: "Detailed conference and peer-reviewed data, confirmed responses and longer follow-up.",
    verification: "Olema release distributed 8 December at 12:00 EST; record is dated to release, not later poster presentations.",
    source: "https://ir.olema.com/news-releases/news-release-details/olema-oncology-announces-data-highlighting-advancement/",
    secondarySource: "https://clinicaltrials.gov/study/NCT06784193"
  },
  {
    id: "swasthya-sangam-allied-registration-2026",
    title: "India launches allied-health workforce registration platform",
    short: "Swasthya Sangam",
    category: "Workforce and credentialing",
    status: "systems",
    statusLabel: "Official government launch; phased implementation",
    geography: "India: Gujarat, Karnataka and Himachal Pradesh initially",
    date: "7 December 2026",
    cancer: "Cross-cutting cancer services; no single cancer type",
    issue: "The Ministry launched a unified registration platform implementing the 2026 allied-health registration regulations. The statutory schedule includes radiotherapy technologists.",
    organization: "Ministry of Health and Family Welfare, NCAHP and C-DAC",
    population: "Eligible allied and healthcare professionals and the State and national bodies processing applications.",
    comparator: "Not applicable; administrative rollout, not a clinical study.",
    endpoint: "Registration, credential verification and linked State and Central Registers; no clinical endpoints.",
    effect: "The Ministry reported scope of 57 professions across 10 categories and expects the platform to serve more than 4 million professionals. That figure is a projection, not completed registrations.",
    safety: "Clinical safety not applicable; patient safety outcomes not measured.",
    whyMatters: "Oncology teams depend on credentialed radiotherapy, imaging and laboratory staff. A verified register can support credential checks and workforce planning.",
    whoAffected: "Allied-health professionals, councils and employers, initially in the three named states.",
    decisionImpact: "Track implementation and credential verification. Do not infer increased staffing, shorter waits or better outcomes.",
    evidenceStrength: "PIB verifies launch and initial geography; the official Act verifies radiotherapy coverage.",
    limitations: "No uptake, oncology-specific staffing counts, processing times or wait-time effects reported. Not a change to radiation facility licensing.",
    indiaImpact: "Official launch in India; other State and Union Territory dates not announced.",
    cost: "Not a treatment price. The PIB release mentions online fee payment but does not specify INR amounts.",
    nextMilestone: "State rollout notices, public register functionality and profession-specific registration data.",
    verification: "PIB published the launch on 7 December at 16:57 IST; checked radiotherapy technologist coverage in the statutory schedule.",
    source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346613&lang=1&reg=48",
    secondarySource: "https://www.indiacode.nic.in/bitstream/123456789/16824/5/A2021-14.pdf#page=32"
  },
  {
    id: "summit-bezuclastinib-rems-review-2026",
    title: "Cogent reports FDA safety-program requirement in mastocytosis review",
    short: "Bezuclastinib REMS review",
    category: "Regulatory safety and access",
    status: "regulatory",
    statusLabel: "Sponsor-reported FDA review requirement; not an approval or confirmed delay",
    geography: "United States regulatory review",
    date: "7 December 2026",
    cancer: "Nonadvanced systemic mastocytosis (mast-cell neoplasm); not GIST",
    issue: "Cogent says FDA notified it that any potential approval for this use would require a Risk Evaluation and Mitigation Strategy with Elements to Assure Safe Use because of potential severe liver injury and monitoring gaps.",
    organization: "Cogent Biosciences; U.S. FDA",
    population: "Adults with nonadvanced systemic mastocytosis and symptoms inadequately controlled with supportive care. SUMMIT Part 2 assigned 118 to drug and 60 to placebo.",
    comparator: "Randomized, double-blind Phase II SUMMIT: bezuclastinib plus best supportive care versus placebo plus best supportive care.",
    endpoint: "Change in patient-reported total symptom score at 24 weeks; liver safety informs review.",
    effect: "Prior results: symptom-score change -24.3 (95% CI -27.56 to -21.08) versus -15.4 (95% CI -19.58 to -11.24). No new efficacy analysis announced.",
    safety: "Sponsor reports 5.9% stopped the drug for elevated aminotransferases, resolving after discontinuation; no observed Hy's-law cases or severe liver injury in treated mastocytosis patients as reported. Wider-use risk is prospective, not an observed severe event.",
    whyMatters: "A safety program could affect prescribers, laboratory monitoring and dispensing access if the indication is approved.",
    whoAffected: "Patients with nonadvanced disease and the clinicians and services who may monitor treatment.",
    decisionImpact: "Treat 30 December as the prior target date. Cogent expects an extension; no revised FDA date, final requirements or decision verified.",
    evidenceStrength: "Sponsor is the source for the FDA communication; prior randomized outcomes are independently peer-reviewed.",
    limitations: "No final REMS document or direct FDA decision verified; separate from the already approved U.S. GIST combination.",
    indiaImpact: "India authorization and availability for this indication not verified; no official launch date found.",
    cost: "No verified price for this indication in USD or INR.",
    nextMilestone: "FDA confirmation of action timing and any final decision or published REMS terms.",
    verification: "Sponsor release on 7 December at 16:30 EST; prior trial evidence checked against Blood and NCT05186753.",
    source: "https://www.globenewswire.com/news-release/2026/12/07/3416860/0/en/cogent-biosciences-announces-fda-update-on-ongoing-review-of-bezuclastinib-nda-for-nonadvanced-systemic-mastocytosis-patients.html",
    secondarySource: "https://ashpublications.org/blood/article/doi/10.1182/blood.2026035031/572405/"
  },
  {
    id: "cervical-screening-cp-sb-us-2026",
    title: "Cervical screening gaps differ by disability in a U.S. study",
    short: "Cervical screening and disability",
    category: "Screening and equity",
    status: "published",
    statusLabel: "Peer-reviewed cross-sectional study; associations only",
    geography: "34 U.S. states; Truveta health systems",
    date: "7 December 2026",
    cancer: "Cervical cancer prevention",
    issue: "Streur and colleagues published detailed screening estimates for women with cerebral palsy or spina bifida using 2017-2022 electronic health records.",
    organization: "University of Michigan-led academic investigators",
    population: "5,874 screening-eligible women aged 21-65: 3,828 with cerebral palsy and 2,046 with spina bifida; 2,249,668 without physical disabilities comprised the reference population.",
    comparator: "Observational disability-group and within-group education comparisons; no assigned intervention.",
    endpoint: "Documented cervical screening; associations with education, age and other covariates.",
    effect: "Screening recorded in 51.4% (1,968/3,828) with cerebral palsy and 69.9% (1,430/2,046) with spina bifida. Some college versus none: adjusted OR 2.69 (95% CI 2.23-3.25) and 1.50 (1.12-2.02), respectively. Pelvic organ prolapse was not associated with screening.",
    safety: "Not applicable; no intervention administered or harms measured.",
    whyMatters: "Overall disability averages can obscure screening gaps and who might benefit from more accessible services.",
    whoAffected: "People eligible for cervical screening with these disabilities, screening programs and primary care teams.",
    decisionImpact: "Supports auditing accommodations and evaluating tailored outreach, not changing screening intervals or inferring causality.",
    evidenceStrength: "Peer-reviewed EHR study supplies estimates and methods; the university had previewed qualitative findings in November.",
    limitations: "Recorded healthcare users may differ from people outside participating systems; possible residual confounding and incomplete capture. No evidence of an intervention effect or reduced mortality.",
    indiaImpact: "No India cohort or policy change; local measurement is needed before transferring numerical estimates.",
    cost: "Costs and INR estimates not reported; no product launch applies.",
    nextMilestone: "Accessibility interventions tested prospectively and local disability-stratified coverage data.",
    verification: "Journal publication dated 7 December; university preview was earlier. New milestone is publication of the full analysis, not first announcement of the qualitative finding.",
    source: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2857484",
    secondarySource: "https://medschool.umich.edu/department-news/study-identifies-cervical-cancer-screening-disparities-among-women-cerebral-palsy-and-spina-bifida"
  },
  {
    id: "cevira-theramex-licence-effective-2026",
    title: "Cevira regional commercialization licence takes effect",
    short: "Cevira licence effective",
    category: "Prevention and commercialization",
    status: "systems",
    statusLabel: "Commercial agreement effective; not a new marketing authorization",
    geography: "Europe, Australia, New Zealand and Turkey; China approval predates this event",
    date: "6 December 2026 disclosure; board notice dated 7 December",
    cancer: "Cervical high-grade squamous intraepithelial lesions (precancer)",
    issue: "Asieris confirmed that conditions for the previously announced Theramex exclusive commercialization licence for the APL-1702 photodynamic drug-device combination were satisfied.",
    organization: "Asieris and Theramex HQ UK Limited; Photocure is the original licensor.",
    population: "Prospective users in licensed regions if locally authorized. Prior APRICITY trial enrolled adults with cervical HSIL.",
    comparator: "No new study; prior multicenter randomized Phase III APRICITY compared APL-1702 with placebo, not excision.",
    endpoint: "Current event: licence effectiveness. Prior study: six-month histologic response with HPV clearance required when residual low-grade disease remained.",
    effect: "Prior Phase III response 41.1% (104/253) versus 21.7% (28/129), P < .001; between-arm CI not captured from the abstract. No new outcome reported.",
    safety: "Prior APRICITY treatment-emergent adverse events: 56.8% versus 56.0%. No new safety data in commercial disclosure.",
    whyMatters: "Identifies the potential supply and launch partner for a nonsurgical precancer treatment; it does not establish patient access.",
    whoAffected: "Patients with cervical HSIL and clinicians and payers in licensed regions, subject to regulatory decisions.",
    decisionImpact: "Track local decisions and access; no immediate change in care from an effective licence.",
    evidenceStrength: "Effective licence confirmed by Asieris and Photocure; clinical context from the previously published trial.",
    limitations: "No regulator decision in licensed regions verified. Asieris reports EMA accepted its application in February; the China authorization is separate.",
    indiaImpact: "India excluded from the licensed territory; CDSCO authorization and commercial access not verified, and no official India launch date found.",
    cost: "Patient prices and INR values not reported. The USD 15 million upfront and USD 11 million near-term regulatory milestone are deal terms, not prices.",
    nextMilestone: "Regulatory decisions, launch notices, reimbursement and patient price in licensed regions.",
    verification: "Confirmed on Asieris and Photocure sites; contemporaneous reports show public disclosure on 6 December after the 7 December edition cutoff.",
    source: "https://asieris.com/announcement-by-jiangsu-yahong-meditech-co-ltd-voluntary-disclosure-on-the-effectiveness-of-the-exclusive-licence-agreement-with-theramex/",
    secondarySource: "https://photocure.com/news/asieris-and-theramex-sign-agreement-for-cevira-distribution-in-europe-128"
  },
  {
    id: "zoci-epnec-fda-breakthrough-2026",
    title: "Zai Lab discloses FDA Breakthrough Therapy designation for extrapulmonary NEC",
    short: "Zoci designation",
    category: "Regulatory development",
    status: "regulatory",
    statusLabel: "Sponsor-disclosed FDA designation; investigational, not approved",
    geography: "United States regulatory action; multicenter clinical program",
    date: "7 December 2026",
    cancer: "Advanced or metastatic extrapulmonary neuroendocrine carcinoma",
    issue: "Zai Lab reported FDA Breakthrough Therapy designation for zocilurtatug pelitecan after progression on or after platinum chemotherapy.",
    organization: "Zai Lab",
    population: "Adults with advanced or metastatic extrapulmonary neuroendocrine carcinoma after platinum. Data submitted to FDA included 59 patients with sufficient follow-up.",
    comparator: "Open-label Phase Ib/II NCT06885281; no concurrent control for the reported cohort.",
    endpoint: "Confirmed response and response duration; cohort safety supplied separately.",
    effect: "Confirmed response 39.0% (23/59); median response duration 5.6 months. No CI in the 7 December filing-subset disclosure; the earlier 60-patient conference analysis is a different denominator.",
    safety: "Among 133 treated patients, 2 (1.5%) had grade 2 pneumonitis or interstitial lung disease; discontinuation for toxicity was under 1%; no treatment-related deaths reported.",
    whyMatters: "Expedited FDA interaction could help evaluate a candidate for a rare post-platinum population with few options.",
    whoAffected: "Adults with platinum-progressed extrapulmonary NEC and neuroendocrine oncology trial teams.",
    decisionImpact: "Track the registration program; designation does not establish clinical superiority, authorization or reimbursement.",
    evidenceStrength: "Dated sponsor disclosure confirms what the company announced; registry corroborates trial design, not the decision or submitted estimates.",
    limitations: "Single-arm evidence; no confirmatory survival benefit or FDA decision letter verified. Do not pool the filing cohort with earlier reports.",
    indiaImpact: "No India authorization or availability verified; no official launch date found.",
    cost: "USD and INR patient prices not reported.",
    nextMilestone: "Full study reporting and a publicly confirmed FDA filing or action.",
    verification: "Sponsor announcement distributed at 07:00 EST; distinguished from earlier Fast Track and November conference data.",
    source: "https://ir.zailaboratory.com/news-releases/news-release-details/zai-lab-receives-us-fda-breakthrough-therapy-designation",
    secondarySource: "https://clinicaltrials.gov/study/NCT06885281"
  },
  {
    id: "gns561-trametinib-cca-phase2a-2026",
    title: "GENFIT reports two confirmed responses and starts Phase IIa in KRAS-mutated bile duct cancer",
    short: "GNS561 Phase IIa",
    category: "Early-phase targeted therapy",
    status: "conference",
    statusLabel: "Press-release-only Phase Ib follow-up; Phase IIa first dosing",
    geography: "Multicenter study; sponsor based in France and the United States",
    date: "7 December 2026",
    cancer: "Advanced KRAS-mutated cholangiocarcinoma",
    issue: "GENFIT reported updated Phase Ib data for GNS561 plus trametinib and said the first Phase IIa patient had been dosed.",
    organization: "GENFIT",
    population: "Phase Ib patients had progressed after one or two standard lines. Phase IIa is planned for about 50 patients after first-line treatment across four countries.",
    comparator: "Open-label, uncontrolled Phase Ib/IIa.",
    endpoint: "Phase Ib tolerability and RECIST activity; Phase IIa primary efficacy endpoint is objective response.",
    effect: "Two confirmed partial responses persisted through week 24; disease control was reported as 52.6%. Updated evaluable denominator and confidence intervals not stated in the release.",
    safety: "The sponsor described tolerability as consistent with prior observations; graded events and discontinuations not reported in this update.",
    whyMatters: "Provides a limited signal and a next trial milestone in a molecularly defined, previously treated bile duct cancer population.",
    whoAffected: "Patients with advanced KRAS-mutated cholangiocarcinoma, investigators and molecular tumor boards.",
    decisionImpact: "Informs trial monitoring only; no established efficacy, survival benefit or approved use for the combination.",
    evidenceStrength: "Sponsor-reported small, early cohort; NCI independently lists trial design.",
    limitations: "No control and incomplete safety and efficacy denominators. Phase IIa first dosing does not establish benefit.",
    indiaImpact: "India authorization, sites and availability for this regimen not verified; no official launch date found.",
    cost: "Original-currency and INR regimen prices not reported.",
    nextMilestone: "Phase IIa interim response and safety data; sponsor guidance is second half of 2027.",
    verification: "Sponsor release distributed at 12:19 EST; cross-checked trial identifiers and study design with NCI.",
    source: "https://www.globenewswire.com/news-release/2026/12/07/3416752/0/en/genfit-positive-data-from-phase-1b-study-of-gns561-in-cholangiocarcinoma-support-launch-of-phase-2a.html",
    secondarySource: "https://www.cancer.gov/research/participate/clinical-trials-search/v?id=NCI-2024-00446"
  },
  {
    id: "mabwell-9mw2821-phase3-interims-2026",
    title: "Mabwell reports Phase III endpoints met in urothelial and cervical cancer",
    short: "9MW2821 Phase III toplines",
    category: "Sponsor-reported Phase III interims",
    status: "conference",
    statusLabel: "Press-release-only topline; effect sizes and safety not reported",
    geography: "China development program; Hong Kong exchange disclosure",
    date: "6 December 2026",
    cancer: "Advanced urothelial carcinoma and recurrent or metastatic cervical cancer",
    issue: "Mabwell reported that interim analyses of two separate randomized, open-label, multicenter Phase III trials of investigational bulumtatug fuvedotin monotherapy met their primary endpoints.",
    organization: "Mabwell (Shanghai) Bioscience",
    population: "CP301: locally advanced or metastatic urothelial cancer after platinum and a PD-(L)1 inhibitor. CP304: recurrent or metastatic cervical cancer after platinum doublet chemotherapy.",
    comparator: "Investigator's choice of chemotherapy in each trial.",
    endpoint: "CP301: progression-free and overall survival. CP304: overall survival.",
    effect: "Sponsor reported that both CP301 endpoints and the CP304 endpoint were met. Effect sizes, confidence intervals, analysis populations and maturity were not reported in the release.",
    safety: "Comparative toxicity, discontinuations and treatment-related deaths not reported in the topline release.",
    whyMatters: "Randomized survival findings could affect post-platinum treatment choices if full results establish a clinically meaningful benefit with acceptable toxicity.",
    whoAffected: "Previously treated urothelial and cervical cancer populations, oncology teams and regulators.",
    decisionImpact: "Track full results and regulatory review. Sponsor pre-submission activity does not establish filing acceptance or approval.",
    evidenceStrength: "Public sponsor disclosure and trial registration support the milestone and study designs; the magnitude and benefit-risk balance cannot be evaluated.",
    limitations: "Interim toplines without numerical outcomes or independent results review. Distinct from the first-line cervical combination and from CP302, which did not report results.",
    indiaImpact: "India authorization, commercial availability and reimbursement not verified; no official India launch date found.",
    cost: "Original-currency and INR prices not reported; no conversion possible.",
    nextMilestone: "Full arm-level efficacy and toxicity, follow-up, and any public NMPA submission or decision.",
    verification: "Cross-checked the sponsor release with its 6 December Hong Kong exchange filing and trial registrations NCT06196736 and NCT06692166.",
    source: "https://mabwell.com/en/news_info/id-250.html",
    secondarySource: "https://www.hkexnews.hk/listedco/listconews/sehk/2026/1206/2026120600038_c.pdf"
  },
  {
    id: "mabwell-9mw2821-cervical-esmo-asia-2026",
    title: "First-line 9MW2821 combination follow-up in advanced cervical cancer",
    short: "9MW2821 cervical combination",
    category: "Early-phase cervical cancer evidence",
    status: "conference",
    statusLabel: "Phase Ib/II conference data; investigational combination",
    geography: "China study; presented at ESMO Asia, Singapore",
    date: "6 December 2026",
    cancer: "Persistent, recurrent or metastatic cervical cancer",
    issue: "Updated CTR20250996 results for bulumtatug fuvedotin plus toripalimab with or without bevacizumab, presented as ESMO Asia 476RO.",
    organization: "Mabwell and participating Chinese investigators",
    population: "60 efficacy-evaluable patients, 30 per cohort, without prior systemic chemotherapy for advanced disease; 93.3% had squamous histology.",
    comparator: "Two treatment cohorts without a concurrent standard-of-care control; not a comparative test of bevacizumab.",
    endpoint: "Objective response, disease control and safety.",
    effect: "Objective response was 76.7% (46/60) overall: 73.3% (22/30) without and 80% (24/30) with bevacizumab. Disease control was 100% overall. Confidence intervals and mature survival outcomes were not reported in the release.",
    safety: "Sponsor reported no new signals at follow-up; detailed adverse-event rates not provided in the release.",
    whyMatters: "Evaluates a first-line ADC combination in a disease with substantial burden, distinct from the post-platinum monotherapy trial.",
    whoAffected: "Patients with advanced cervical cancer, gynecologic oncologists and trial sites.",
    decisionImpact: "Supports follow-up and controlled testing; it does not establish a preferred regimen or the contribution of bevacizumab.",
    evidenceStrength: "Conference and sponsor-reported exploratory cohorts; exchange filing corroborates the disclosure, not independent verification of outcomes.",
    limitations: "Small efficacy-evaluable cohorts, mostly squamous disease; no concurrent control and no established survival advantage.",
    indiaImpact: "India authorization, commercial availability and reimbursement for this combination not verified; no official India launch date found.",
    cost: "Regimen price in original currency and INR not reported; no conversion possible.",
    nextMilestone: "Detailed safety, response duration and controlled first-line evidence.",
    verification: "Presentation scheduled at 09:55 Singapore time (07:25 IST) on 6 December; sponsor release and HKEX filing report the updated follow-up.",
    source: "https://mabwell.com/en/news_info/id-249.html",
    secondarySource: "https://www.hkexnews.hk/listedco/listconews/sehk/2026/1206/2026120600038_c.pdf"
  },
  {
    id: "bot-bal-c800-01-esmo-asia-2026",
    title: "Botensilimab plus balstilimab: five-cohort survival and response update",
    short: "BOT+BAL five-cohort update",
    category: "Early-phase immunotherapy",
    status: "conference",
    statusLabel: "Phase Ib selected-cohort follow-up; noncomparative",
    geography: "Multicenter trial; data presented at ESMO Asia, Singapore",
    date: "6 December 2026",
    cancer: "MSS metastatic colorectal cancer without active liver metastases, sarcoma, ovarian cancer, NSCLC and hepatocellular carcinoma",
    issue: "Agenus reported expanded cohort-level follow-up from the open-label Phase Ib C-800-01 basket study, not a new randomized readout.",
    organization: "Agenus and C-800-01 investigators",
    population: "274 heavily pretreated patients in five selected cohorts; the lung and liver cohorts had disease refractory or resistant to prior PD-(L)1 therapy.",
    comparator: "No concurrent control in this selected-cohort analysis.",
    endpoint: "Confirmed objective response, duration of response, overall survival and safety.",
    effect: "Confirmed response and estimated two-year survival, respectively: MSS colorectal 26/123 and 41%; sarcoma 12/54 and 60%; ovarian 8/37 and 45%; NSCLC 6/42 and 23%; liver 3/18 and 20%. Median follow-up was 10.3 to 20.2 months across cohorts; confidence intervals not reported in the release. The colorectal cohort had been reported earlier.",
    safety: "Across 411 treated patients, 32% had grade 3 or higher treatment-related adverse events and 22% had grade 3 or higher treatment-related immune-mediated adverse events. Sponsor reported no treatment-related deaths or new signals.",
    whyMatters: "Distinguishes cohorts where long-term follow-up and controlled research may be useful while making severe immune toxicity visible.",
    whoAffected: "Heavily pretreated patients in the studied cohorts, treating oncologists and trial investigators.",
    decisionImpact: "May inform referral to trials; no comparative efficacy or change to usual care follows from this analysis.",
    evidenceStrength: "Conference and sponsor-reported cohort analysis; trial registry corroborates the design, not the new estimates.",
    limitations: "Small selected populations, differing eligibility and follow-up; two-year survival is estimated and not a treatment effect. The sponsor reports narrow authorization in Armenia for eligible MSS colorectal cancer; the other uses are investigational.",
    indiaImpact: "India authorization, commercial availability and reimbursement not verified; no official India launch date found.",
    cost: "No verified original-currency or INR price for these uses; no conversion possible.",
    nextMilestone: "Full cohort reporting, longer follow-up and controlled indication-specific trials.",
    verification: "Sponsor release distributed 6 December 02:50 UTC and presented at ESMO Asia that morning. Registry NCT03860272 and the announced agenda corroborate the study and session.",
    source: "https://investor.agenusbio.com/news/news-details/2026/Agenus-Reports-Long-Term-Survival-and-Broad-Clinical-Activity-with-BOTBAL-Across-Five-Historically-Immunotherapy-Resistant-Cancers-at-ESMO-Asia-2026/default.aspx",
    secondarySource: "https://clinicaltrials.gov/study/NCT03860272"
  },
  {
    id: "target-d-101-nsclc-naclc-2026",
    title: "VS-7375 response update in previously treated KRAS G12D lung cancer",
    short: "TARGET-D 101 lung cohort",
    category: "Early-phase targeted therapy",
    status: "conference",
    statusLabel: "Phase I/II conference update; investigational",
    geography: "Presented in Scottsdale, US; distinct from the GenFleet China cohort",
    date: "5 December 2026",
    cancer: "KRAS G12D-mutated metastatic non-small cell lung cancer",
    issue: "Verastem updated its open-label TARGET-D 101 study of VS-7375 monotherapy at the IASLC/ASCO North America Conference on Lung Cancer.",
    organization: "Verastem Oncology and TARGET-D 101 investigators",
    population: "26 previously treated patients in the reported 600 mg daily cohort; data cutoff 13 November 2026.",
    comparator: "No concurrent control.",
    endpoint: "Confirmed objective response, disease control and treatment-related adverse events.",
    effect: "Confirmed objective response 46% (12/26); disease control 88% (23/26). Confidence intervals and mature survival benefit not reported.",
    safety: "27% (7/26) had grade 3 treatment-related adverse events; no grade 4 or 5 treatment-related events reported. One patient stopped for grade 2 nausea and vomiting.",
    whyMatters: "Provides an updated mutation-specific activity and tolerability signal in a previously treated lung cancer population.",
    whoAffected: "Patients with previously treated KRAS G12D-mutated metastatic NSCLC, thoracic oncologists and trial programs.",
    decisionImpact: "Relevant to trial referral and follow-up; not a basis to replace standard care or prefer one KRAS inhibitor.",
    evidenceStrength: "Sponsor-reported conference data; registry supports the trial design, not independent confirmation of the estimates.",
    limitations: "Small uncontrolled cohort; the 600 mg results do not establish outcomes at the 900 mg dose used in TARGET-D 202.",
    indiaImpact: "India authorization, availability and reimbursement not verified; no official India launch date found.",
    cost: "Official commercial price and INR price not reported; no conversion possible.",
    nextMilestone: "TARGET-D 202 response, duration and safety data and peer-reviewed reporting.",
    verification: "Sponsor release timestamp 5 December 4:45 PM EST (6 December 03:15 IST), consistent with the scheduled oral session. This is separate from the September GenFleet readout.",
    source: "https://finance.yahoo.com/healthcare/articles/vs-7375-potential-best-class-214500418.html",
    secondarySource: "https://clinicaltrials.gov/study/NCT07020221"
  },
  {
    "date": "2 December 2026",
    "status": "systems",
    "indiaImpact": "No CDSCO authorization, India commercial access or official launch for this use verified.",
    "cost": "Not a treatment price. Sponsor estimated about EUR 25 million in avoided trial spending over three years; no verified India patient cost or INR conversion.",
    "id": "phoebus-maat033-planned-closure",
    "title": "MaaT Pharma intends to discontinue the PHOEBUS transplant trial",
    "short": "PHOEBUS planned closure",
    "category": "Transplant supportive care / trial operations",
    "statusLabel": "Sponsor-announced planned closure for portfolio reasons; not a negative efficacy result",
    "geography": "France-based sponsor; allogeneic transplant trial",
    "cancer": "Hematologic malignancies treated with allogeneic hematopoietic stem cell transplantation",
    "issue": "MaaT Pharma announced plans to discontinue the Phase IIb PHOEBUS trial of investigational MaaT033, citing its cash position and portfolio priorities. Closure completion was not verified.",
    "organization": "MaaT Pharma; PHOEBUS investigators",
    "population": "Patients undergoing allogeneic hematopoietic stem cell transplantation; actual enrollment at decision not reported.",
    "comparator": "Randomized, placebo-controlled Phase IIb: MaaT033 versus placebo.",
    "endpoint": "Overall survival at 12 months was the primary endpoint.",
    "effect": "No arm-level survival, effect size or confidence interval disclosed. The company did not attribute the decision to efficacy or safety.",
    "safety": "MaaT reported that the independent monitoring board had recommended continued monitoring in September; no numerical safety results were disclosed.",
    "whyMatters": "Planned closure may leave a gap in randomized survival evidence for transplant supportive care and affects participants' follow-up.",
    "whoAffected": "Trial participants, transplant teams, investigators and research sites.",
    "decisionImpact": "Track participant follow-up and registry updates; do not infer efficacy failure, safety equivalence or a change in standard care.",
    "evidenceStrength": "Dated primary sponsor disclosure confirms intent and stated reason. No independently reviewed results accompanied it.",
    "limitations": "Operational milestone only; MaaT033 remains investigational and other studies are separate. Registry closure status could not be independently retrieved.",
    "nextMilestone": "Registry closure update, participant follow-up plan and public analysis of available trial data.",
    "verification": "Sponsor release identifies NCT05762211; independent registry status check was blocked by a browser challenge.",
    "source": "https://www.maatpharma.com/december-2-2026-maat-pharma-announces-strategic-portfolio-prioritization-and-intention-to-discontinue-the-phase-2b-phoebus-trial/",
    "secondarySource": "https://clinicaltrials.gov/study/NCT05762211"
  },
  {
    "date": "2 December 2026",
    "status": "published",
    "indiaImpact": "No India-specific implementation, reimbursement, or official launch date verified.",
    "cost": "No comparative cost, official price or INR estimate reported.",
    "id": "bc-survivorship-prs313-2026",
    "title": "Breast cancer cohort links polygenic risk with second breast events, not mortality",
    "short": "PRS and breast cancer survivorship",
    "category": "Survivorship / risk biomarker / cohort evidence",
    "statusLabel": "Peer-reviewed prospective cohort; clinical utility unproven",
    "geography": "Six registry sites in Australia, Canada and the United States",
    "cancer": "Invasive breast cancer",
    "issue": "Zeinomar and colleagues evaluated polygenic scores after an invasive breast cancer diagnosis. PRS313 was associated with second breast events, but not all-cause mortality.",
    "organization": "Breast Cancer Family Registry investigators; no commercial test evaluated",
    "population": "2,977 genotyped women with invasive breast cancer enrolled from 1995 to 2011.",
    "comparator": "Adjusted associations per standard deviation of PRS313, not randomized screening or treatment.",
    "endpoint": "All-cause mortality and second breast cancers, including ipsilateral recurrences and new primary invasive tumors.",
    "effect": "Fully adjusted HR per SD for second breast events 1.19 (95% CI 1.07-1.32); ER-positive subgroup HR 1.29 (95% CI 1.12-1.47). All-cause mortality HR 0.99 (95% CI 0.92-1.06).",
    "safety": "Testing or surveillance harms were not measured as intervention outcomes.",
    "whyMatters": "Risk estimates may inform future surveillance studies, but do not show that extra imaging or preventive treatment improves outcomes.",
    "whoAffected": "Breast cancer survivors, genetics services and survivorship teams.",
    "decisionImpact": "Supports research on risk stratification; does not justify altering surveillance or treatment on PRS alone.",
    "evidenceStrength": "Peer-reviewed prospective registry cohort with adjusted estimates, not a clinical utility trial.",
    "limitations": "Possible residual confounding, incomplete event confirmation and a score originally trained in European ancestry; transportability and calibration in India are unverified.",
    "nextMilestone": "Independent multi-ancestry validation and prospective evaluation of risk-guided surveillance, absolute benefit and harms.",
    "verification": "Results checked against the full JAMA Network Open report and its published outcome definitions.",
    "source": "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2857229",
    "secondarySource": ""
  },
  {
    "date": "2 December 2026",
    "status": "published",
    "indiaImpact": "No India-specific implementation, reimbursement, or official launch date verified.",
    "cost": "No comparative cost, official price or INR estimate reported.",
    "id": "retzius-sparing-rapr-japan-2026",
    "title": "Retzius-sparing prostatectomy cohort reports better urinary recovery",
    "short": "Retzius-sparing surgical outcomes",
    "category": "Surgery / quality of life / observational evidence",
    "statusLabel": "Peer-reviewed multicenter observational cohort; oncologic equivalence not established",
    "geography": "Five institutions in Japan",
    "cancer": "Localized prostate cancer (cT1-3N0M0)",
    "issue": "Kobayashi and colleagues compared patient-reported outcomes after Retzius-sparing and conventional robot-assisted radical prostatectomy.",
    "organization": "Kobayashi and participating institutional investigators; no device manufacturer evaluated",
    "population": "368 patients, including 102 Retzius-sparing and 266 conventional cases.",
    "comparator": "Conventional robot-assisted prostatectomy; approaches not randomly assigned.",
    "endpoint": "Urinary continence, urinary quality of life, sexual function, surgical margins and biochemical recurrence.",
    "effect": "Retzius-sparing was associated with better urinary recovery; sexual-function differences were not significant. Biochemical recurrence HR 1.49 (95% CI 0.55-4.05) and margin OR 0.83 (95% CI 0.44-1.56) were imprecise.",
    "safety": "Few early recurrence events; results cannot establish equivalent cancer control or perioperative safety.",
    "whyMatters": "Urinary recovery matters to surgical counseling, but functional benefits must be weighed against uncertainty about longer-term cancer control.",
    "whoAffected": "Surgical candidates and urology teams counseling on operative technique.",
    "decisionImpact": "Informs counseling and comparative research, not a recommendation to prefer either technique for all patients.",
    "evidenceStrength": "Prospective multicenter observational evidence with repeated patient-reported measures.",
    "limitations": "Residual selection bias, missing patient-reported outcomes, different lymph-node dissection rates and limited recurrence events. No new device approval.",
    "nextMilestone": "Longer oncologic follow-up and stronger comparative data with standardized selection and morbidity reporting.",
    "verification": "Peer-reviewed BJU International study, DOI 10.1111/bju.70567.",
    "source": "https://doi.org/10.1111/bju.70567",
    "secondarySource": ""
  },
  {
    "date": "27 November 2026",
    "status": "regulatory",
    "id": "linvoseltamab-mhra-mm-2026",
    "title": "MHRA approves linvoseltamab for previously treated multiple myeloma",
    "short": "Lynozyfic UK approval",
    "category": "Regulatory approval / BCMA bispecific",
    "statusLabel": "UK approved; routine NHS funding not verified",
    "geography": "United Kingdom",
    "cancer": "Relapsed or refractory multiple myeloma",
    "issue": "MHRA authorized linvoseltamab monotherapy to Regeneron UK Limited through International Recognition Procedure Route B. Eligible adults have progressed after their last therapy and had at least three prior treatments, including an immunomodulatory agent, a proteasome inhibitor and an anti-CD38 antibody.",
    "organization": "MHRA; Regeneron UK Limited",
    "population": "LINKER-MM1, a multicenter open-label Phase I/II study; 117 patients in the 200 mg cohort cited by MHRA.",
    "comparator": "No randomized comparator in the reported cohort.",
    "endpoint": "Objective response and response duration; complete response or better is descriptive.",
    "effect": "MHRA reported responses in 83/117 (71%) and complete responses in 58/117 (about 50%). The peer-reviewed longer follow-up reported 71% response, 52% complete response or better and median response duration 29.4 months. Different cutoffs should not be pooled; MHRA did not report confidence intervals.",
    "safety": "EU product information identifies cytokine release syndrome, neurologic toxicity including ICANS, serious infections and cytopenias. The MHRA release did not provide UK-specific adverse-event rates.",
    "whyMatters": "Adds a licensed option for heavily pretreated UK patients; delivery requires a team equipped to monitor and manage bispecific antibody toxicities.",
    "whoAffected": "Eligible adults, myeloma and infusion teams, and UK formulary decision-makers.",
    "decisionImpact": "Enables UK regulatory use within the indication; does not establish funded NHS access or comparative superiority.",
    "evidenceStrength": "Direct regulator confirmation of approval; peer-reviewed single-arm efficacy evidence.",
    "limitations": "No randomized comparison or causal survival advantage demonstrated. UK product information and commissioning arrangements should be checked as published.",
    "indiaImpact": "CDSCO authorization, commercial availability, reimbursement and official India launch date not verified.",
    "cost": "Official UK price in GBP and India price in INR not verified; no conversion made.",
    "nextMilestone": "UK prescribing information, NICE appraisal and local commissioning decisions; any India regulatory action.",
    "verification": "MHRA approval cross-checked against peer-reviewed LINKER-MM1 follow-up; safety context from EU prescribing information.",
    "source": "https://www.gov.uk/government/news/mhra-approves-linvoseltamab-to-treat-adults-with-multiple-myeloma",
    "secondarySource": "https://pubmed.ncbi.nlm.nih.gov/41387038/"
  },
  {
    "date": "27 November 2026",
    "status": "regulatory",
    "id": "hertuzo-brazil-supply-2026",
    "title": "Biocon confirms Hertuzo Brazil approval and local supply pathway",
    "short": "Hertuzo Brazil supply pathway",
    "category": "Biosimilar / manufacturing and access",
    "statusLabel": "Brazil approved on 23 November; 27 November company disclosure; supply not confirmed",
    "geography": "Brazil; Biocon is based in India",
    "cancer": "HER2-positive early, metastatic or unresectable locally recurrent breast cancer within the Brazilian label",
    "issue": "Biocon confirmed that its partner Bionovis received ANVISA approval for Hertuzo, a pertuzumab biosimilar. Its consortium with Bionovis and Bahiafarma has a 10-year Productive Development Partnership that could enable local supply to Brazil's public system. The partnership and regulator action predate the company disclosure.",
    "organization": "Biocon; Bionovis; Bahiafarma; ANVISA",
    "population": "Eligible patients with HER2-positive disease: selected high-risk early cancers in the neoadjuvant or adjuvant setting and eligible metastatic or unresectable recurrent cancers without prior anti-HER2 treatment or chemotherapy for metastatic disease.",
    "comparator": "Reference pertuzumab (Perjeta); biosimilar comparability, not a superiority trial.",
    "endpoint": "Comparability of quality, efficacy, safety and immunogenicity. No new clinical trial report in the disclosure.",
    "effect": "No new clinical effect estimates, confidence intervals, awarded volumes or demonstrated savings reported.",
    "safety": "ANVISA cites comparability; no new product-specific adverse-event rates disclosed in the November notice.",
    "whyMatters": "A biosimilar and local production pathway may diversify supply for eligible patients in Brazil, without guaranteeing access or savings.",
    "whoAffected": "Eligible Brazilian patients, oncology teams, public purchasers and consortium manufacturers.",
    "decisionImpact": "Track local supply and procurement; approval is not a purchase award, price cut or proof of availability.",
    "evidenceStrength": "Direct regulator notice verifies the indication and approval date; company and Bahiafarma confirm the partnership.",
    "limitations": "Actual production, dispensing, contracts and acquisition costs are not established by these sources.",
    "indiaImpact": "Indian developer involvement does not imply an India approval or launch for Hertuzo. Local availability and an official India launch date were not verified.",
    "cost": "Official acquisition price in BRL and India price in INR not verified; no conversion made.",
    "nextMilestone": "Public procurement or contract disclosure, delivery dates and confirmed local availability.",
    "verification": "27 November Biocon disclosure cross-checked against ANVISA's Portuguese notice of 23 November and English notice of 27 November.",
    "source": "https://www.biocon.com/biocon-announces-approval-for-biosimilar-pertuzumab-in-brazil-through-local-partner-bionovis/",
    "secondarySource": "https://www.gov.br/anvisa/en/updates/anvisa-approves-new-drug-for-breast-cancer-treatment"
  },
  {
    "date": "27 November 2026",
    "status": "systems",
    "id": "icsis-slovenia-screening-2026",
    "title": "Slovenia reports progress on three organized cancer screening initiatives",
    "short": "Slovenia ICSIS screening milestone",
    "category": "Screening / public health implementation",
    "statusLabel": "Official project closeout update; no national rollout decision or outcomes reported",
    "geography": "Slovenia; Ljubljana",
    "cancer": "Cervical, prostate and lung cancer",
    "issue": "IARC reported progress at the ICSIS final conference: risk-adapted prostate screening design (PETER), modernization of the existing cervical programme toward HPV-based screening (ZORA), and assessment of a possible lung screening programme (LUKA).",
    "organization": "Institute of Oncology Ljubljana; IARC; Erasmus MC; European Commission Technical Support Instrument",
    "population": "Slovenian screening-eligible populations; new eligibility thresholds and coverage counts not reported.",
    "comparator": "Not applicable to the conference update; no comparative outcome analysis published with it.",
    "endpoint": "Protocol and pathway development, laboratory requirements, capacity assessment, and economic modelling; no clinical trial phase.",
    "effect": "No participation, stage shift, mortality, comparative effect or confidence interval reported.",
    "safety": "No measured screening harms reported; false positives, overdiagnosis and follow-up capacity remain relevant to programme evaluation.",
    "whyMatters": "Organized screening depends on referral capacity and follow-up, not just test availability; the work identifies implementation issues for three pathways.",
    "whoAffected": "Slovenian screening participants, laboratories, primary care, diagnostic services and programme managers.",
    "decisionImpact": "Informs decisions on pilots and programme design; does not establish national implementation dates or effectiveness.",
    "evidenceStrength": "Official event report and host project listing confirm the implementation work; not evidence of clinical benefit.",
    "limitations": "No new adoption policy, implementation timetable, numerical outcomes or cost-effectiveness findings disclosed.",
    "indiaImpact": "No India launch or policy implication directly established; local pathways would need separate evaluation.",
    "cost": "Programme or per-test costs in EUR and INR not reported; no conversion made.",
    "nextMilestone": "Official eligibility, pilots or implementation dates, uptake, harms, diagnostic resolution and budget results.",
    "verification": "IARC dated closeout summary, cross-checked against the Ljubljana institute project listing.",
    "source": "https://www.iarc.who.int/news-events/iarc-researchers-highlight-progress-in-screening-initiatives-in-slovenia/",
    "secondarySource": "https://www.onko-i.si/raziskovanje/projekti-in-projektne-novice/mednarodni-projekti"
  },
  {
    id: "iba-chengdu-proton-nmpa-review",
    title: "IBA reports China review acceptance for Chengdu proton therapy filing",
    short: "Chengdu proton therapy filing",
    category: "Radiotherapy / medical device regulation",
    status: "regulatory",
    statusLabel: "Company-reported review acceptance; not a device approval",
    geography: "Chengdu, China",
    date: "26 November 2026",
    cancer: "Oncology radiotherapy; tumor types not specified in the filing update.",
    issue: "IBA reported that China's NMPA accepted the Chengdu site registration application for review following local proton therapy trials. The date of the regulator's action was not disclosed.",
    organization: "Ion Beam Applications (IBA); China National Medical Products Administration (NMPA)",
    population: "Chengdu proton therapy trial participants; eligibility, diagnoses and sample size not reported in the update.",
    comparator: "Not reported.",
    endpoint: "IBA reported that primary endpoints had been met; their definitions and study design were not disclosed in this update.",
    effect: "Effect sizes, confidence intervals and patient outcomes were not reported.",
    safety: "Adverse-event data were not reported.",
    whyMatters: "The review could affect future access to proton radiotherapy in Chengdu, but the report does not establish a clinical benefit.",
    whoAffected: "Chengdu radiotherapy teams, hospital planners and potential patients; exact eligible population not verified.",
    decisionImpact: "Track review outcome and site readiness. Acceptance does not establish device approval, service availability, coverage or superiority to photon therapy.",
    evidenceStrength: "Official sponsor disclosure supports the filing milestone. A regulator decision or detailed trial report remains pending verification.",
    limitations: "Device dossier identifier, label, trial design and detailed results were not included. Shenzhen and Zhuozhou dossiers were being finalized, not accepted.",
    indiaImpact: "No India availability change or officially announced India launch for the reviewed filing; a China site filing does not alter India access.",
    cost: "No official local price in CNY or patient cost reported; no INR conversion available.",
    nextMilestone: "NMPA public decision, device dossier details, site commissioning and reimbursement information.",
    verification: "IBA's dated corporate disclosure; underlying NMPA record and trial dataset pending independent verification.",
    source: "https://www.globenewswire.com/news-release/2026/11/26/3410661/0/en/third-quarter-2026-update-strong-order-intake-and-resilient-backlog-underpin-fy2026-guidance.html",
    secondarySource: ""
  },
  {
    "date": "25 November 2026",
    "status": "published",
    "cost": "No official cost or procurement price verified; no INR conversion available.",
    "indiaImpact": "Studied in India. CDSCO authorization for this supportive-care use, commercial availability for this indication and an official launch date were not verified.",
    "id": "chlorophyllin-rectal-tnt-2026",
    "title": "Chlorophyllin and acute toxicity during rectal cancer treatment",
    "short": "Chlorophyllin rectal cancer Phase II",
    "category": "Supportive care / radiotherapy toxicity",
    "statusLabel": "Peer-reviewed randomized Phase II; investigational",
    "geography": "Two tertiary cancer centers in India",
    "cancer": "Locally advanced nonmetastatic mid or low rectal adenocarcinoma",
    "organization": "Tata Memorial Centre investigators; commercial manufacturer not verified",
    "issue": "The trial found less acute toxicity with prophylactic sodium copper chlorophyllin during intensified total neoadjuvant therapy (TNT).",
    "population": "73 adults suitable for chemotherapy and radiotherapy (37 intervention, 36 placebo).",
    "comparator": "Oral sodium copper chlorophyllin versus placebo, double-blinded, alongside short-course radiotherapy, multiagent chemotherapy and a brachytherapy boost.",
    "endpoint": "Primary: acute grade 2 or higher gastrointestinal, hematologic or genitourinary toxicity. Secondary: grade 3 or higher toxicity and treatment compliance.",
    "effect": "Grade 2 or higher toxicity: 65% vs 94%, absolute reduction 29.6 percentage points (90% CI 15.2-43.9), RR 0.69 (90% CI 0.56-0.86). Grade 3 or higher: 27% vs 53%, RR 0.51 (90% CI 0.30-0.86). Chemotherapy dose reductions: 11% vs 28% (p=0.07).",
    "safety": "No unexpected serious drug-related events reported. Late toxicity and long-term cancer outcomes are not yet reported.",
    "whyMatters": "Acute toxicity can disrupt intensive rectal cancer treatment.",
    "whoAffected": "Rectal cancer patients and multidisciplinary teams using intensified TNT, particularly in India.",
    "decisionImpact": "Supports confirmatory research, not routine supplementation or changes to treatment schedules.",
    "evidenceStrength": "Randomized double-blind evidence with a prespecified endpoint; Phase II estimates use 90% confidence intervals.",
    "limitations": "Small study at two affiliated centers, short follow-up and regimen-specific findings. Acute patient-reported outcomes and tumor-control effects remain unresolved.",
    "nextMilestone": "Multicenter Phase III confirmation and longer follow-up for toxicity and cancer control.",
    "verification": "Full journal abstract and publisher research summary; trial identifiers NCT05856305 and CTRI/2023/04/051458.",
    "source": "https://jamanetwork.com/journals/jamaoncology/article-abstract/2857374",
    "secondarySource": "https://jamanetwork.com/journals/jamaoncology/fullarticle/2857370"
  },
  {
    "date": "25 November 2026",
    "status": "published",
    "cost": "No official cost or procurement price verified; no INR conversion available.",
    "indiaImpact": "No official India implementation, reimbursement, or launch date verified.",
    "id": "sthlm3-psa-polygenic-risk-2026",
    "title": "PSA and genetic risk in 10-year prostate cancer screening follow-up",
    "short": "STHLM3 risk-stratified screening",
    "category": "Screening / genetic risk / observational follow-up",
    "statusLabel": "Peer-reviewed cohort; not a trial of genetic-risk-guided screening",
    "geography": "Stockholm, Sweden",
    "cancer": "Prostate cancer",
    "organization": "STHLM3 investigators / Karolinska Institutet",
    "issue": "A follow-up analysis assessed whether family history and polygenic risk refine long-term estimates within baseline PSA strata.",
    "population": "59,067 men aged 50-69 without prior prostate cancer and with valid baseline PSA; polygenic scores assessed under the trial design at PSA of at least 1 ng/mL.",
    "comparator": "PSA strata, first-degree family history versus none, and highest versus lowest polygenic risk quintile; not randomized to these risk groups.",
    "endpoint": "Clinically significant prostate cancer (grade group 2 or higher) and prostate cancer mortality.",
    "effect": "Ten-year clinically significant cancer risk was 0.5%, 5.9% and 21% at PSA below 1, 1 to below 3, and at least 3 ng/mL. In the middle PSA stratum, top versus bottom polygenic quintile HR was 3.53 (95% CI 2.36-5.28). The mortality association was HR 2.71 (95% CI 1.19-6.16) for top versus bottom quintile.",
    "safety": "No comparative harms assessed for a genetic-risk-guided program; overdiagnosis and biopsy burden remain relevant.",
    "whyMatters": "Could inform who might benefit from different screening intervals or further assessment.",
    "whoAffected": "Screening-age men, primary care and urology teams, and screening programs.",
    "decisionImpact": "Supports testing risk-adapted screening strategies; does not validate a new screening interval or show reduced mortality from testing.",
    "evidenceStrength": "Large population cohort with long follow-up; genetic-risk associations are not randomized intervention effects.",
    "limitations": "Predominantly Scandinavian or European ancestry, differential biopsy referral, and enrollment before widespread MRI use. Generalizability and calibration require local validation.",
    "nextMilestone": "Prospective comparison in MRI-era pathways with diverse ancestry and measurement of downstream harms.",
    "verification": "Peer-reviewed cohort report; ISRCTN record corroborates the parent study, not the new estimates.",
    "source": "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2857137",
    "secondarySource": "https://www.isrctn.com/ISRCTN84445406"
  },
  {
    "date": "25 November 2026",
    "status": "published",
    "cost": "No official cost or procurement price verified; no INR conversion available.",
    "indiaImpact": "No official India implementation, reimbursement, or launch date verified.",
    "id": "pannet-late-recurrence-2026",
    "title": "Late recurrence after pancreatic neuroendocrine tumor resection",
    "short": "PanNET surveillance after year 5",
    "category": "Postoperative surveillance / recurrence risk",
    "statusLabel": "Peer-reviewed retrospective cohort; proposed strategy not prospectively tested",
    "geography": "Five high-volume US academic centers",
    "cancer": "Localized well-differentiated pancreatic neuroendocrine tumors",
    "organization": "Ventin and multicenter US surgical investigators",
    "issue": "Late recurrence varied by postoperative risk in a multicenter cohort, suggesting a strategy to test for more targeted follow-up imaging.",
    "population": "1,769 resected patients, including 851 observed beyond five postoperative years.",
    "comparator": "Low, intermediate and high recurrence-risk groups; no randomized surveillance schedule comparison.",
    "endpoint": "Recurrence over time and discrimination of the lymph node-negative PanNET recurrence score.",
    "effect": "Ten-year cumulative recurrence incidence 22.6% (95% CI 19.8-25.5). Annual recurrence hazard after year 5 was 3.5% (95% CI 2.6-4.4) per person-year. Among patients disease-free at five years, residual cumulative recurrence incidence was 1.2% (95% CI 0.0-3.0), 11.2% (5.6-16.9), and 22.9% (15.3-30.4) by increasing risk group.",
    "safety": "Safety of reducing imaging, including delayed detection, was not evaluated in a comparative study.",
    "whyMatters": "Follow-up imaging uses resources and can detect clinically important late relapses.",
    "whoAffected": "Resected PanNET patients and endocrine oncology, surgery and imaging teams.",
    "decisionImpact": "Supports evaluating risk-adapted follow-up; not sufficient by itself to stop surveillance at five years.",
    "evidenceStrength": "Multicenter retrospective cohort with competing-risk analysis; prior score development is background, not independent confirmation of the new findings.",
    "limitations": "Potential selection, surveillance-intensity and follow-up bias; applicability in other settings and outcomes after reduced surveillance are unverified.",
    "nextMilestone": "Independent validation and prospective assessment of recurrence detection, downstream outcomes and cost.",
    "verification": "Peer-reviewed multicenter cohort report and prior recurrence-score publication.",
    "source": "https://jamanetwork.com/journals/jamaoncology/article-abstract/2857371",
    "secondarySource": "https://pubmed.ncbi.nlm.nih.gov/41405980/"
  },
  {
    "date": "25 November 2026",
    "status": "published",
    "cost": "No official cost or procurement price verified; no INR conversion available.",
    "indiaImpact": "No official India implementation, reimbursement, or launch date verified.",
    "id": "head-neck-prehab-neutral-2026",
    "title": "Short exercise prehabilitation did not improve early mobility after head and neck cancer surgery",
    "short": "Head and neck prehabilitation: neutral trial",
    "category": "Surgery / rehabilitation / negative randomized trial",
    "statusLabel": "Peer-reviewed small randomized trial; no significant benefit detected",
    "geography": "Single tertiary center, Portland, Oregon, United States",
    "cancer": "Head and neck cancer requiring free flap reconstruction",
    "organization": "Bhatnagar and colleagues / Oregon Health & Science University",
    "issue": "The short preoperative exercise protocol was feasible but did not improve early postoperative mobility in the analyzed patients.",
    "population": "52 randomized; 40 analyzed after 12 postrandomization discontinuations (20 per arm).",
    "comparator": "Two to five weeks of walking and strength training versus control.",
    "endpoint": "Daily postoperative step count through discharge or up to postoperative day 14; secondary outcomes included complications, length of stay and pain.",
    "effect": "No significant differences in postoperative step counts or secondary outcomes. The abstract did not report the randomized primary-effect confidence interval. An exploratory association with higher baseline activity is not a treatment effect.",
    "safety": "No group difference in postoperative complications reported; detailed exercise-related adverse-event rates not verified.",
    "whyMatters": "Prehabilitation adds time and coordination before complex surgery; this trial limits claims for the tested program.",
    "whoAffected": "Patients undergoing head and neck cancer resection with free flap reconstruction and their surgical and rehabilitation teams.",
    "decisionImpact": "Does not support promising early mobility improvement from this protocol; does not rule out effects of other programs.",
    "evidenceStrength": "Randomized comparison, limited by small sample, attrition and short follow-up.",
    "limitations": "Single center, selected patients, variable flap distribution and similar preoperative activity in both groups.",
    "nextMilestone": "Larger randomized studies with better retention and longer functional follow-up.",
    "verification": "Peer-reviewed trial report identifies registration NCT06079697.",
    "source": "https://jamanetwork.com/journals/jamaotolaryngology/article-abstract/2856818",
    "secondarySource": "https://clinicaltrials.gov/study/NCT06079697"
  },
  {
    "date": "25 November 2026",
    "status": "regulatory",
    "cost": "No official cost or procurement price verified; no INR conversion available.",
    "indiaImpact": "Indian manufacturing link is documented; no change in domestic availability or Indian launch date was announced.",
    "id": "beta-cofepris-oncology-certification-2026",
    "title": "Beta Drugs reports COFEPRIS certification for 48 oncology formulations",
    "short": "Mexico oncology supply certification",
    "category": "Manufacturing / oncology supply / regulatory watch",
    "statusLabel": "Company exchange filing; product-level registrations and supply not verified",
    "geography": "Mexico; Indian manufacturer",
    "cancer": "Oncology portfolio; indications not disclosed",
    "organization": "Beta Drugs Limited / COFEPRIS",
    "issue": "An exchange-filed release reports certification covering 48 formulations across injectable, oral solid and suspension products. The company expects sales in its fiscal year ending 2027.",
    "population": "Potentially Mexican oncology patients and purchasers; products and eligible populations not disclosed.",
    "comparator": "Not applicable; manufacturing and commercial notice.",
    "endpoint": "Certification scope and eventual commercial supply; no clinical endpoints.",
    "effect": "48 formulations reported. Volume, availability, product identities, clinical effects and confidence intervals not reported or not applicable.",
    "safety": "No product-level quality, safety or pharmacovigilance data reported.",
    "whyMatters": "A certified supplier could broaden sourcing, but a change in Mexican hospital supply or affordability has not been shown.",
    "whoAffected": "Mexican oncology procurement teams and patients, and the Indian manufacturer.",
    "decisionImpact": "Monitor product registrations and tenders; the filing does not demonstrate procurement, dispensing, or patient access.",
    "evidenceStrength": "Primary company exchange filing verifies the disclosure; independent regulator confirmation not found.",
    "limitations": "Certification should not be conflated with product-specific authorization, commercial launch or reimbursement.",
    "nextMilestone": "Identify COFEPRIS documentation, named products, registrations, commercial supply and procurement terms.",
    "verification": "Company filing on the National Stock Exchange of India; independent regulator documentation pending verification.",
    "source": "https://nsearchives.nseindia.in/corporate/BETA_25112026130954_press_release_cofepris.pdf",
    "secondarySource": ""
  },
  {
    id: "prism-1-quemliclustat-pdac-discontinued-2026",
    title: "PRISM-1 quemliclustat Phase III discontinued after negative interim analysis",
    short: "PRISM-1 Phase III discontinuation",
    category: "Negative Phase III / trial discontinuation / pancreatic cancer",
    status: "conference",
    statusLabel: "Sponsor-reported prespecified interim analysis; OS boundary not reached and trial discontinued",
    geography: "Global randomized multicenter trial; country-level outcomes and India participation were not reported in the discontinuation release",
    date: "23 November 2026",
    cancer: "Treatment-naive metastatic pancreatic ductal adenocarcinoma",
    issue: "Arcus discontinued the randomized Phase III PRISM-1 study after the independent data monitoring committee reviewed a prespecified event-driven interim analysis and found that the efficacy boundary for overall survival was not reached. Primary and secondary efficacy outcomes were described as similar between treatment groups, removing this investigational CD73-inhibitor regimen from planned first-line development on the available evidence.",
    organization: "Arcus Biosciences; PRISM-1 investigators and independent data monitoring committee",
    population: "Approximately 650 adults with previously untreated metastatic pancreatic ductal adenocarcinoma were reported as enrolled by Arcus. The latest verified ClinicalTrials.gov snapshot listed estimated enrollment of 610; the discrepancy reflects different source snapshots and is not resolved in the public interim disclosure.",
    comparator: "Quemliclustat, an investigational oral small-molecule CD73 inhibitor, plus gemcitabine and nab-paclitaxel versus placebo plus the same chemotherapy, randomized 2:1 in a double-blind design.",
    endpoint: "Overall survival was the primary endpoint. Secondary endpoints included progression-free survival, objective response rate, duration of response, disease control rate, and safety.",
    effect: "The prespecified interim overall-survival efficacy boundary was not reached. Arcus stated that the primary and secondary endpoints showed similar efficacy between groups but did not report hazard ratios, confidence intervals, medians, event counts, response rates, duration-of-response estimates, disease-control rates, multiplicity details, or subgroup results.",
    safety: "Arcus reported no differences in adverse events or toxicity between arms. Numerical rates of grade 3 or higher events, serious or fatal events, treatment discontinuation, dose modification, or individual toxicities were not reported.",
    whyMatters: "Metastatic pancreatic ductal adenocarcinoma remains highly lethal and needs effective first-line additions to chemotherapy. A negative global Phase III interim analysis prevents an unsupported treatment change, redirects patients and research resources, and tests the clinical value of CD73 inhibition in this setting.",
    whoAffected: "Patients enrolled in PRISM-1 and their care teams; adults with untreated metastatic pancreatic cancer; gastrointestinal oncologists; trial sites; regulators; research sponsors; and investigators developing adenosine-pathway therapies.",
    decisionImpact: "Supports discontinuing PRISM-1 and determining protocol-specific next steps for participants. It does not establish that all CD73 inhibition is ineffective, quantify possible benefit or harm, or guide use outside a trial; quemliclustat remains unapproved and should not be used as a first-line standard based on this result.",
    evidenceStrength: "High for the operational conclusion because a global randomized double-blind Phase III trial underwent an independent prespecified interim review and was stopped. Clinical interpretability is currently moderate because the evidence is sponsor-reported only and no numerical efficacy, safety, subgroup, quality-of-life, or subsequent-treatment dataset has been released.",
    limitations: "Press-release-only interim disclosure; registry status had not yet been updated at the verified snapshot; public sources differ on approximately 650 enrolled versus 610 estimated; no numerical endpoints, confidence intervals, subgroup findings, patient-reported outcomes, subsequent therapy, treatment exposure, or peer-reviewed report; discontinuation timing and participant-level next steps remain investigator-specific.",
    indiaImpact: "No CDSCO authorization, India filing, India subgroup result, official price, reimbursement decision, procurement action, patient-support programme, or anticipated India launch was reported or verified. As the investigational Phase III study is being discontinued, no India commercial launch should be inferred.",
    cost: "Not applicable for an unapproved investigational regimen. No official commercial price, original-currency regimen cost, INR conversion, reimbursement decision, procurement figure, or cost-effectiveness estimate was reported or verified.",
    nextMilestone: "Registry status update; full numerical OS, PFS, response, disease-control, safety, quality-of-life, and subgroup disclosure; peer-reviewed publication; and clarification of participant follow-up and any remaining quemliclustat development plans.",
    verification: "Verified from Arcus Biosciences' 23 November 2026 official discontinuation release and cross-checked against ClinicalTrials.gov NCT06608927, which confirms the randomized, placebo-controlled, double-blind Phase III design, treatment-naive metastatic PDAC population, interventions, primary OS endpoint, and secondary endpoints. The registry snapshot predated the discontinuation and had no posted results.",
    source: "https://investors.arcusbio.com/investors-and-media/press-releases/press-release-details/2026/Arcus-Provides-Update-on-Phase-3-PRISM-1-Study-of-Quemliclustat-in-Metastatic-Pancreatic-Cancer/default.aspx",
    secondarySource: "https://clinicaltrials.gov/study/NCT06608927"
  },
  {
    id: "trofuse-015-sac-tmt-gastroesophageal-phase3-2026",
    title: "TroFuse-015 sacituzumab tirumotecan in previously treated gastroesophageal cancer",
    short: "TroFuse-015 Phase III OS signal",
    category: "Positive Phase III topline / antibody-drug conjugate / gastrointestinal oncology",
    status: "conference",
    statusLabel: "Sponsor-reported Phase III topline; OS positive, PFS negative, full data pending",
    geography: "Global multicenter trial across the Americas, Europe, and Asia; no India site was listed in the verified registry record",
    date: "20 November 2026",
    cancer: "Locally advanced unresectable or metastatic gastric, gastroesophageal-junction, or esophageal adenocarcinoma after at least two prior systemic regimens",
    issue: "Merck reported that the randomized Phase III TroFuse-015 trial met its primary overall-survival endpoint with investigational TROP2-directed antibody-drug conjugate sacituzumab tirumotecan versus physician-choice chemotherapy. The trial did not meet its blinded-central-review progression-free-survival endpoint, and no numerical efficacy or safety results have yet been released.",
    organization: "Merck & Co. / MSD; sacituzumab tirumotecan is licensed from Kelun-Biotech; TroFuse-015 investigators",
    population: "473 adults with measurable advanced or metastatic gastroesophageal adenocarcinoma, ECOG performance status 0 or 1, progression after at least two prior chemotherapy and/or immunotherapy regimens, and prior trastuzumab where available and appropriate for HER2-positive disease.",
    comparator: "Sacituzumab tirumotecan 4 mg/kg intravenously on days 1, 15, and 29 of each 42-day cycle versus investigator choice of trifluridine-tipiracil, irinotecan, paclitaxel, or docetaxel with protocol-specified dosing.",
    endpoint: "Overall survival was the primary endpoint. Secondary endpoints included blinded-independent-central-review progression-free survival, objective response rate, duration of response, adverse events, and treatment discontinuation due to adverse events.",
    effect: "At the final analysis, the sponsor described the overall-survival improvement as statistically significant and clinically meaningful, with consistency across subgroups regardless of TROP2 expression. Hazard ratio, confidence interval, medians, event counts, and landmark survival rates were not reported. PFS did not meet the prespecified secondary endpoint; ORR nominally favored sacituzumab tirumotecan but was not formally tested under the prespecified analysis plan.",
    safety: "The sponsor reported no new safety signal and said the profile was consistent with prior sacituzumab tirumotecan studies. Rates of grade 3 or higher events, serious events, fatal events, interstitial lung disease, stomatitis, ocular toxicity, hematologic toxicity, dose modification, and discontinuation were not reported in the topline release.",
    whyMatters: "Later-line metastatic gastroesophageal adenocarcinoma has limited effective options and short survival. A global randomized overall-survival benefit could establish the first TROP2-directed ADC pathway in this setting, but the discordant PFS result and absent numerical dataset require careful review before clinical adoption.",
    whoAffected: "Adults with heavily pretreated advanced gastric, gastroesophageal-junction, or esophageal adenocarcinoma; medical oncologists; infusion services; gastrointestinal tumor boards; regulators; payers; biomarker laboratories; and trial networks.",
    decisionImpact: "Supports full scientific presentation and regulatory submission. It does not support routine use before authorization, reveal the absolute survival gain, establish a TROP2-testing requirement, or explain why OS improved without a statistically significant central-review PFS benefit.",
    evidenceStrength: "Potentially high because this is a 473-patient global randomized Phase III trial with overall survival as the primary endpoint. Current certainty is moderate because disclosure is sponsor-only topline, effect sizes and event counts are absent, PFS was negative, ORR was not formally tested, and detailed safety and subgroup data remain unavailable.",
    limitations: "Press-release-only topline; open-label design with blinded central radiology review; heterogeneous physician-choice comparator; no reported OS magnitude, PFS estimates, response counts, duration, quality of life, subsequent therapy, treatment exposure, detailed toxicity, multiplicity framework, country-level outcomes, or peer-reviewed report; regulatory review has not occurred.",
    indiaImpact: "No CDSCO authorization, India filing, official launch date, India trial site, India subgroup result, distributor, reimbursement decision, procurement action, patient-support programme, official price, or anticipated India launch was reported or verified.",
    cost: "Not reported. No official US or other-country price, original-currency regimen cost, INR conversion, India price, reimbursement decision, procurement figure, or cost-effectiveness estimate exists for this investigational indication.",
    nextMilestone: "Presentation of numerical OS, PFS, ORR, duration, safety, quality-of-life, subsequent-therapy, and subgroup data at a medical meeting; peer review; regulatory submissions and decisions; and any official India filing or access announcement.",
    verification: "Verified from Merck's 20 November 2026 official topline release and cross-checked against the ClinicalTrials.gov NCT06356311 record, which confirms the 473-patient randomized Phase III design, population, comparator, endpoints, dosing, and active-not-recruiting status. No results were posted in the registry at review time.",
    source: "https://www.merck.com/news/merck-announces-trofuse-015-trial-evaluating-sacituzumab-tirumotecan-sac-tmt-met-primary-endpoint-of-overall-survival-os-in-third-line-or-later-locally-advanced-unresectable-or-metastatic-gastroes/",
    secondarySource: "https://clinicaltrials.gov/study/NCT06356311"
  },
  {
    id: "pediatric-medical-imaging-brain-tumor-risk-2026",
    title: "Pediatric medical-imaging radiation and later brain-tumor risk",
    short: "Pediatric imaging radiation cohort",
    category: "Prevention / diagnostic safety / radiation protection",
    status: "published",
    statusLabel: "Peer-reviewed retrospective cohort; dose-response association, not randomized causation",
    geography: "United States and Ontario, Canada; six US health systems and provincial population data",
    date: "19 November 2026",
    cancer: "Incident brain and other central nervous system tumors after childhood medical imaging",
    issue: "A JAMA cohort study quantified a dose-response association between cumulative ionizing-radiation exposure to the brain from medical imaging in childhood and subsequent brain-tumor risk. The result supports justification and dose optimization when ionizing imaging is clinically indicated, not avoidance of necessary diagnostic imaging.",
    organization: "University of California, San Francisco; Kaiser Permanente and other participating US health systems; ICES and Ontario collaborators; study investigators",
    population: "3,704,860 children born from 1996 through 2016, enrolled from birth in six US health systems or Ontario, alive and cancer-free at age 2 years, and followed for 45,671,641 person-years; 1,536 brain tumors were diagnosed.",
    comparator: "Time-varying cumulative radiation dose to the brain from medical imaging, lagged by two years, compared across dose categories with no recorded ionizing-imaging exposure as the reference. This was an observational exposure analysis, not an imaging-versus-no-imaging trial.",
    endpoint: "Incident brain or other central nervous system tumor; hazard ratios by cumulative-dose category and excess relative risk per 100 mGy. Absolute excess risk was estimated through age 21 years.",
    effect: "Brain-tumor risk rose with cumulative dose: HR 1.86 (95% CI 1.16-2.81) for 5 to less than 50 mGy, 2.30 (95% CI 1.64-3.12) for 50 to less than 75 mGy, and 3.85 (95% CI 2.43-5.75) for 150 mGy or more versus no exposure. Excess relative risk was 1.27 per 100 mGy (95% CI 0.83-1.77; p<0.001). Exposure comparable to one head CT was associated with an estimated 7.9 excess brain tumors per 10,000 children by age 21, approximately one excess tumor per 1,266 head CT examinations.",
    safety: "The measured issue is delayed radiation-associated cancer risk. The study does not quantify immediate harm from foregoing clinically necessary imaging, sedation or contrast risks, or patient-specific benefit-risk; lower-dose or nonionizing alternatives should be considered only when clinically appropriate.",
    whyMatters: "CT and other ionizing modalities are indispensable in pediatric trauma, congenital disease, neurologic emergencies, and serious illness. A large real-world dose-response estimate gives clinicians, radiologists, health systems, and families a clearer basis for minimizing avoidable exposure while preserving timely diagnosis.",
    whoAffected: "Children and adolescents receiving ionizing medical imaging; parents and caregivers; pediatricians; emergency clinicians; radiologists; medical physicists; referring specialists; hospital quality teams; equipment purchasers; and radiation-protection policy makers.",
    decisionImpact: "Supports explicit clinical justification, use of the lowest diagnostically adequate protocol, avoidance of unnecessary repeat imaging, and nonionizing alternatives when equivalent and available. It does not support withholding indicated CT, establish that every observed tumor was caused by imaging, or define a universal individual risk threshold.",
    evidenceStrength: "Moderate-to-high for a dose-response association because the cohort included 3.7 million children, organ-dose reconstruction, a two-year exposure lag, long follow-up, and 1,536 tumors. Causal certainty remains limited by observational design, possible confounding by indication, reverse causation despite the lag, dose-estimation error, and incomplete capture of imaging outside participating systems.",
    limitations: "Retrospective observational design; follow-up ended in 2017 at US sites and 2024 in Ontario; imaging indications and inherited or clinical tumor predisposition may not be fully controlled; latency beyond young adulthood is not captured; organ doses were estimated rather than individually measured; residual confounding and reverse causation remain possible; absolute-risk estimates are population averages, not patient-specific predictions.",
    indiaImpact: "The radiation-protection principle is relevant to Indian pediatric imaging, but no India cohort, national protocol change, regulatory action, official dose audit, procurement standard, reimbursement decision, cost estimate, or implementation milestone was reported or verified. Transferability depends on local equipment, protocol optimization, referral patterns, medical-physics capacity, and availability of MRI or ultrasound alternatives.",
    cost: "Not reported. No original-currency or INR cost, procurement figure, reimbursement decision, protocol-conversion budget, cost-effectiveness analysis, or official India pricing was provided.",
    nextMilestone: "Replication with contemporary lower-dose protocols and longer latency; analyses by imaging indication, tumor subtype, age, and predisposition; external validation in additional health systems and countries; and evaluation of dose-optimization interventions without diagnostic delay or missed disease.",
    verification: "Verified from the 19 November 2026 peer-reviewed JAMA article and cross-checked against its accompanying editorial. The dashboard reports association and absolute excess-risk estimates without treating observational exposure as randomized causal proof.",
    source: "https://jamanetwork.com/journals/jama/article-abstract/2857040",
    secondarySource: "https://jamanetwork.com/journals/jama/article-abstract/2857046"
  },
  {
    id: "stage-ia-nsclc-surgery-vs-sbrt-proximal-analysis-2026",
    title: "Surgery versus SBRT for stage IA NSCLC after proximal confounding adjustment",
    short: "Stage IA NSCLC surgery vs SBRT cohort",
    category: "Surgery / radiotherapy / comparative observational evidence",
    status: "published",
    statusLabel: "Peer-reviewed national cohort; nonrandomized and residual confounding remains",
    geography: "United States; SEER-Medicare national database",
    date: "18 November 2026",
    cancer: "Stage IA non-small cell lung cancer treated with sublobar resection or stereotactic body radiation therapy",
    issue: "A JAMA Surgery cohort study used proximal causal inference and negative-control proxies to address frailty and comorbidity that bias observational comparisons of surgery and SBRT. The apparent surgery advantage became much smaller after this adjustment but remained statistically significant.",
    organization: "Massachusetts General Hospital, St Jude Children's Research Hospital, Dana-Farber/Partners Cancer Care, Mayo Clinic Arizona, University of Pennsylvania, and study investigators",
    population: "4,251 SEER-Medicare patients with stage IA NSCLC treated from 2010-2019 and followed through 21 December 2021; mean age 75.6 years, 2,558 received SBRT, and 1,693 underwent sublobar resection.",
    comparator: "Sublobar surgical resection versus SBRT. Unadjusted, conventional measured-confounder-adjusted, and proximal analyses were compared; billing-code proxies and other-cause mortality were used as negative controls for hidden frailty and comorbidity.",
    endpoint: "Lung cancer-specific mortality, reported as hazard differences with 95% confidence intervals.",
    effect: "The unadjusted hazard difference associated with SBRT versus surgery was 0.047 person-years (95% CI 0.038-0.055), conventional adjustment reduced it to 0.024 (95% CI 0.014-0.034), and proximal adjustment reduced it further to 0.012 (95% CI 0.0013-0.027).",
    whyMatters: "Operable older adults often face a high-stakes choice between a procedure and noninvasive radiation. The analysis shows that much of the apparent survival difference in standard observational studies is selection bias, while leaving a small surgery-associated advantage that may inform but cannot settle multidisciplinary counseling.",
    whoAffected: "Older adults with operable stage IA NSCLC; thoracic surgeons; radiation oncologists; pulmonologists; geriatric-oncology teams; tumor boards; guideline groups; and researchers comparing nonrandomized treatments.",
    decisionImpact: "Supports individualized multidisciplinary discussion rather than treating conventional database estimates as causal proof. It does not establish surgery as superior for every operable patient, define the best treatment for medically inoperable patients, or replace a sufficiently powered randomized comparison.",
    evidenceStrength: "Moderate for demonstrating substantial hidden confounding and a smaller residual surgery-associated mortality difference in a large national cohort. Low-to-moderate for causal treatment selection because assignment was nonrandom, proxies may not capture all frailty, and clinical versus pathologic staging differences may remain.",
    limitations: "Retrospective SEER-Medicare cohort; predominantly older US population; sublobar resection rather than all surgical strategies; treatment years 2010-2019; no randomization; possible residual bias from staging, pulmonary reserve, performance status, tumor location, patient preference, and unmeasured treatment selection; hazard differences are not individual absolute survival probabilities.",
    indiaImpact: "No India cohort, cost comparison, radiotherapy-capacity assessment, surgical-resource analysis, guideline change, reimbursement decision, procurement action, or national implementation milestone was reported or verified. Transferability depends on local operative risk, staging quality, SBRT access, and multidisciplinary capacity.",
    cost: "Not reported. No comparative US or India treatment cost, reimbursement decision, procurement figure, or cost-effectiveness result was provided.",
    nextMilestone: "External validation in broader and younger cohorts; analyses including lobectomy and contemporary staging; prospective pragmatic evidence; patient-reported outcomes; treatment burden and cost comparisons; and guideline review.",
    verification: "Verified from the 18 November 2026 peer-reviewed JAMA Surgery article and its accompanying editorial. The record reports association after advanced adjustment, not randomized causal superiority.",
    source: "https://jamanetwork.com/journals/jamasurgery/article-abstract/2856946",
    secondarySource: "https://jamanetwork.com/journals/jamasurgery/article-abstract/2856952"
  },
  {
    id: "iarc-intervener-screening-tool-launch-2026",
    title: "IARC INTERVENER tool links cancer-screening barriers to evidence-based actions",
    short: "IARC INTERVENER screening tool",
    category: "Screening / implementation science / decision-support infrastructure",
    status: "systems",
    statusLabel: "Public IARC tool launch; pilot usability evidence, no population outcome evaluation",
    geography: "Global; English-language launch with pilot collaborators from 41 countries",
    date: "18 November 2026",
    cancer: "Breast, cervical, and colorectal cancer screening programmes",
    issue: "IARC publicly launched INTERVENER, a web-based implementation tool that helps programmes identify and prioritize barriers across the screening continuum and match them to evidence-based, multicomponent, limited-evidence, or macro-level interventions.",
    organization: "International Agency for Research on Cancer; CanScreen5 collaborators; partner experts and country screening-programme representatives",
    population: "The development framework covers screening programmes and stakeholders rather than individual patients. The pilot exposed collaborators from 41 countries to a tool containing 81 barriers and more than 60 matched interventions; 18 collaborators completed the usability survey.",
    comparator: "Not applicable as a clinical comparator. The development study used expert review, systematic evidence searches, and a single-group usability pilot without a control tool or pre-specified programme-outcome comparison.",
    endpoint: "Barrier prioritization across six screening-continuum steps, intervention matching, usability, perceived usefulness for situational analysis, stakeholder discussion, and implementation planning.",
    effect: "Among 18 pilot respondents, 17 (94%) found the page logically organized, 16 (89%) found it useful for situational analysis, and 15 (83%) found it useful for stakeholder prioritization and implementation planning. These are small self-reported usability results, not screening-uptake or mortality effects.",
    whyMatters: "Screening programmes often know that participation is low but lack a structured way to distinguish availability, access, affordability, acceptability, governance, information-system, guideline, and quality-assurance barriers. A reusable evidence-linked workflow can improve programme planning and make assumptions explicit.",
    whoAffected: "Health ministries; cancer-control programmes; screening managers; clinicians; laboratories; primary-care networks; policy-makers; advocates; implementation partners; and populations underserved by breast, cervical, or colorectal screening.",
    decisionImpact: "Can support structured diagnosis of programme bottlenecks and selection of candidate interventions for local appraisal. It does not replace local data, stakeholder consensus, economic and political analysis, procurement planning, or evaluation of participation, diagnostic resolution, treatment completion, stage, or mortality.",
    evidenceStrength: "High for the tool's public availability and documented evidence-mapping framework; moderate for usability because pilot feedback was strongly positive; low for programme effectiveness because only 18 respondents completed the pilot survey and no controlled implementation or health outcome was measured.",
    limitations: "English-only at launch; small self-selected pilot survey with 44% response; pilot countries were not representative of every region; evidence strength varies across matched interventions; macro-level approaches often lack systematic-review support; the tool does not automatically model budget, feasibility, equity, workforce, or implementation outcomes.",
    indiaImpact: "The tool is globally accessible, but no India pilot result, national adoption, government endorsement, integration with population screening, budget, procurement action, reimbursement decision, or measured India outcome was reported or verified.",
    cost: "Not reported. Public web access was announced, but no implementation budget, staffing requirement, India programme cost, procurement figure, or cost-effectiveness estimate was provided.",
    nextMilestone: "Spanish, French, and Arabic versions; broader testing; documented country adoption; integration with CanScreen5 data; prospective evaluation of selected interventions; and reporting of participation, follow-up, treatment, equity, cost, and cancer outcomes.",
    verification: "Verified from IARC's 18 November 2026 launch notice and cross-checked against the peer-reviewed open-access development and pilot study.",
    source: "https://www.iarc.who.int/news-events/intervener-a-new-tool-from-iarc-to-improve-cancer-screening/",
    secondarySource: "https://doi.org/10.1186/s12913-024-12171-w"
  },
  {
    id: "iarc-covid-cancer-mortality-54-countries-2026",
    title: "Cancer mortality during COVID-19 disruption across 54 countries",
    short: "IARC 54-country pandemic mortality analysis",
    category: "Epidemiology / health-system resilience / mortality surveillance",
    status: "published",
    statusLabel: "Peer-reviewed population-level observed-versus-expected analysis",
    geography: "54 countries in 14 regions using the WHO Mortality Database",
    date: "18 November 2026",
    cancer: "All cancers combined, lung cancer, pancreatic cancer, breast cancer, and leukaemia",
    issue: "IARC and WHO highlighted a peer-reviewed analysis comparing observed cancer mortality in 2020-2023 with rates projected from 2015-2019. Overall observed mortality was lower than expected, but divergence widened over time and varied substantially by cancer, age, country, and region, complicating simple claims about the pandemic's cancer impact.",
    organization: "International Agency for Research on Cancer; World Health Organization; University of Sao Paulo; Universidad Peruana Cayetano Heredia; University of Otago; partner investigators",
    population: "Adults aged 20 years or older in 54 countries, representing more than 2.3 million cancer deaths annually. Analyses covered all cancers combined and lung, pancreatic, breast, and leukaemia mortality from 2020-2023.",
    comparator: "Observed age-standardized mortality rates in 2020-2023 versus expected rates projected from 2015-2019 trends using estimated annual percentage change, stratified by year, age, cancer, country, and region.",
    endpoint: "Age-standardized cancer mortality and observed-to-expected rate ratios.",
    effect: "Overall observed mortality was below expected levels, with modest differences in 2020 that widened by 2023. Country-specific rate-ratio ranges were 0.62-1.19 for breast cancer, 0.67-1.18 for leukaemia, 0.87-1.16 for lung cancer, and 0.91-1.20 for pancreatic cancer; Western Asia showed the widest regional divergence.",
    whyMatters: "The study cautions against assuming a uniform mortality excess or absence of harm after service disruption. Variation in cancers with better prognosis may identify greater vulnerability to delayed screening and treatment and supports explicit continuity and backlog-recovery plans for future crises.",
    whoAffected: "People requiring cancer screening, diagnosis, and treatment during health emergencies; cancer services; public-health agencies; mortality registries; emergency planners; health ministries; and researchers evaluating delayed system effects.",
    decisionImpact: "Supports cancer-specific and country-specific continuity planning and mortality surveillance rather than a single global pandemic-effect estimate. It does not prove that health-service disruption caused any particular country's deviation or that lower recorded cancer mortality represents better outcomes.",
    evidenceStrength: "High for the descriptive international mortality pattern because it uses the WHO Mortality Database, standardized rates, pre-pandemic projections, and more than 2.3 million annual deaths. Moderate-to-low for causal interpretation because observed-versus-expected differences can reflect competing COVID deaths, coding, registration, demographic change, trend specification, and unmeasured policy and care differences.",
    limitations: "Ecological country-level analysis; only 54 countries with sufficiently available mortality data; projections assume continuation of 2015-2019 trends; no direct patient-level linkage to screening, diagnosis, treatment delay, infection, or cause reclassification; rate-ratio ranges are heterogeneous rather than pooled intervention effects; India-specific estimates were not reported in the accessible abstract or IARC summary.",
    indiaImpact: "No India-specific rate ratio, subgroup, registry result, care-recovery policy, programme budget, procurement action, or implementation milestone was reported or verified from the accessible sources. No India conclusion was inferred from other countries.",
    cost: "Not applicable as a treatment price. No health-system recovery cost, India budget, procurement figure, reimbursement decision, or cost-effectiveness estimate was reported.",
    nextMilestone: "Longer follow-up; country-specific analyses with diagnostic stage, treatment interruption, competing mortality, and coding validation; linkage to screening and care backlogs; and evaluation of resilience interventions during future crises.",
    verification: "Verified from IARC's 18 November 2026 official summary and the peer-reviewed International Journal of Cancer abstract, PMID 42984378. Causal claims about service disruption are not made.",
    source: "https://www.iarc.who.int/news-events/global-impact-of-the-covid19-pandemic-on-cancer-mortality-an-analysis-of-54-countries/",
    secondarySource: "https://pubmed.ncbi.nlm.nih.gov/42984378/"
  },
  {
    id: "pivot-006-cretostimogene-intermediate-risk-nmibc-2026",
    title: "PIVOT-006 adjuvant cretostimogene after complete NMIBC resection",
    short: "PIVOT-006 Phase III topline RFS benefit",
    category: "Positive Phase III topline / intravesical oncolytic immunotherapy / recurrence prevention",
    status: "conference",
    statusLabel: "Press-release-only Phase III topline; investigational and full presentation pending",
    geography: "United States and Canada; approximately 90 sites",
    date: "16 November 2026",
    cancer: "Intermediate-risk and solitary high-grade Ta 3 cm or smaller non-muscle-invasive bladder cancer after complete tumor resection",
    issue: "CG Oncology reported positive topline results from randomized Phase III PIVOT-006 comparing adjuvant intravesical cretostimogene grenadenorepvec with surveillance after complete transurethral resection. The product remains investigational and the full dataset is scheduled for presentation on 2 December 2026.",
    organization: "CG Oncology; PIVOT-006 investigators",
    population: "367 patients across approximately 90 US and Canadian sites with recurrent low-grade Ta within 12 months, solitary low-grade Ta larger than 3 cm, multifocal low-grade Ta, solitary high-grade Ta 3 cm or smaller, or low-grade T1 disease.",
    comparator: "Complete transurethral tumor resection followed by intravesical cretostimogene versus complete resection followed by surveillance.",
    endpoint: "Recurrence-free survival was the primary endpoint. The sponsor's presentation notes that death was not counted as an RFS event and describes protocol-specific censoring rules.",
    effect: "At 17 months median follow-up, cretostimogene reduced the reported recurrence hazard by 68% versus surveillance, HR 0.32 (95% CI 0.23-0.45), p<0.0001. Median RFS, landmark recurrence-free rates, subgroup effects, and absolute recurrence counts were not reported in the release.",
    whyMatters: "A safe adjuvant treatment that materially delays recurrence after resection could reduce repeat procedures and disease burden in a broad NMIBC population that currently lacks an FDA-approved adjuvant option for this exact setting.",
    whoAffected: "Patients with intermediate-risk or selected high-grade Ta NMIBC; urologists; urologic oncologists; cystoscopy and intravesical-treatment services; regulators; payers; and bladder-cancer trial networks.",
    decisionImpact: "Supports regulatory review and detailed scientific scrutiny, but does not justify routine treatment before full presentation, peer review, and authorization. The result should not be conflated with the separate single-arm BOND-003 BCG-unresponsive CIS evidence.",
    evidenceStrength: "Potentially high because PIVOT-006 is a 367-patient randomized Phase III trial with a large reported RFS effect, but current certainty is limited by sponsor-only topline disclosure, absent absolute recurrence data and medians, incomplete subgroup and safety detail, and no peer-reviewed report.",
    limitations: "Press-release-only preliminary analysis; open-label design; surveillance control; death excluded from the RFS definition; protocol-specific censoring; no median RFS, landmark rates, event counts, multiplicity plan, detailed high-grade subgroup, progression, cystectomy, quality-of-life, resource-use, or mature long-term safety data; and regulator review remains pending.",
    indiaImpact: "No CDSCO authorization, India trial site, filing, official launch date, distributor, India subgroup, validated intravesical-delivery pathway, price, reimbursement decision, procurement action, or patient-support program was reported or verified.",
    cost: "Investigational. No official price in any currency, India price, reimbursement decision, procurement figure, administration cost, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Late-breaking Society of Urologic Oncology presentation on 2 December 2026; full efficacy and safety dataset; planned BLA submission in Q2 2027; peer review; regulator assessment; and any official CDSCO or India access action.",
    verification: "Verified from CG Oncology's 16 November 2026 official topline release and investor presentation and cross-checked against PIVOT-006 registry identifier NCT06111235. No FDA approval has been granted for cretostimogene.",
    source: "https://cgoncology.gcs-web.com/news-releases/news-release-details/pivot-006-phase-3-registrational-trial-demonstrates",
    secondarySource: "https://clinicaltrials.gov/study/NCT06111235"
  },
  {
    id: "panku-esophagus01-izalontamab-brengitecan-2026",
    title: "PANKU-Esophagus01 izalontamab brengitecan after first-line chemoimmunotherapy",
    short: "PANKU-Esophagus01 EGFR-HER3 ADC",
    category: "Positive Phase III evidence / antibody-drug conjugate / second-line therapy",
    status: "published",
    statusLabel: "Peer-reviewed randomized Phase III PFS and OS benefit; investigational outside China and high-grade hematologic toxicity",
    geography: "80 hospitals in China; peer-reviewed JAMA publication",
    date: "12 November 2026",
    cancer: "Recurrent or metastatic esophageal squamous cell carcinoma after first-line PD-1 or PD-L1 inhibitor plus platinum chemotherapy",
    issue: "The open-label Phase III PANKU-Esophagus01 trial compared izalontamab brengitecan, an EGFR-HER3 bispecific antibody-drug conjugate carrying a topoisomerase I inhibitor payload, with physician-selected irinotecan, paclitaxel, or docetaxel.",
    organization: "Baili-Bio (Chengdu); SystImmune; Sichuan Biokin; PANKU-Esophagus01 investigators",
    population: "497 adults were randomized 1:1 after progression on first-line PD-1 or PD-L1 inhibitor plus platinum-containing chemotherapy; 493 received treatment. Median age was 61 years, 90.1% were men, all participants were enrolled in China, and patients with brain metastases were excluded.",
    comparator: "Izalontamab brengitecan 2.5 mg/kg on days 1 and 8 every three weeks versus physician-selected irinotecan, paclitaxel, or docetaxel every three weeks.",
    endpoint: "Dual primary endpoints were blinded-independent-central-review progression-free survival and overall survival; objective response and safety were secondary outcomes.",
    effect: "Median PFS was 4.17 versus 1.97 months (HR 0.50, 95% CI 0.40-0.63; p<0.001), and median OS was 9.79 versus 7.20 months (HR 0.63, 95% CI 0.48-0.82; p<0.001). Objective response was 27.7% (69/249) versus 9.3% (23/248).",
    whyMatters: "This is randomized evidence of both disease-control and survival improvement in a post-chemoimmunotherapy setting with limited options. The absolute gains are clinically relevant but must be weighed against substantial hematologic toxicity and the China-only evidence base.",
    whoAffected: "Patients with recurrent or metastatic ESCC after first-line chemoimmunotherapy; gastrointestinal and thoracic oncologists; hematology and supportive-care teams; regulators; payers; and ADC developers.",
    decisionImpact: "Supports regulatory and guideline evaluation in China, but does not establish routine use where the product is unapproved. Treatment selection should account for the 2.59-month median OS difference, the 2.20-month median PFS difference, hematologic monitoring, prior therapy, performance status, and uncertain generalizability outside China.",
    evidenceStrength: "High for comparative efficacy because this was a 497-patient randomized Phase III trial with blinded central PFS review and statistically significant PFS and OS endpoints; certainty is moderated by open-label treatment, interim follow-up, China-only enrollment, and exclusion of brain metastases.",
    limitations: "Open-label design; interim analysis and short follow-up; all sites and participants were in China; 90.1% of participants were men; patients with brain metastases were excluded; biomarker data for EGFR and HER3 were unavailable; the chemotherapy control was heterogeneous; quality-of-life and mature long-term safety data were not reported in the abstract; and cross-trial comparisons are inappropriate.",
    indiaImpact: "No CDSCO authorization, India filing, clinical availability, official launch date, distributor, India subgroup, reimbursement decision, procurement action, or local hematologic-monitoring pathway was reported or verified. The China-only population requires external validation before India-specific adoption assumptions.",
    cost: "Not applicable as an investigational regimen outside its current development setting. No official commercial price, China reimbursement price, India price, procurement figure, or cost-effectiveness analysis was reported or verified.",
    nextMilestone: "China regulatory status and guideline review; mature OS, duration-of-response, quality-of-life, and detailed safety results; biomarker analyses; external validation in broader geographic and demographic populations; and any CDSCO filing or India study and access pathway.",
    verification: "Verified from the 12 November 2026 peer-reviewed JAMA report and cross-checked against ClinicalTrials.gov NCT06304974. The record is not represented as an FDA, EMA, or CDSCO approval.",
    source: "https://jamanetwork.com/journals/jama/fullarticle/2856710",
    secondarySource: "https://clinicaltrials.gov/study/NCT06304974"
  },
  {
    id: "camoral-perioperative-camrelizumab-hnscc-2026",
    title: "CAMORAL perioperative camrelizumab plus chemotherapy for resectable HNSCC",
    short: "CAMORAL perioperative chemoimmunotherapy",
    category: "Randomized Phase II evidence / perioperative immunotherapy / surgery",
    status: "published",
    statusLabel: "Peer-reviewed randomized Phase II EFS signal; Phase III confirmation required",
    geography: "Four academic hospitals in China; peer-reviewed JAMA Oncology publication",
    date: "12 November 2026",
    cancer: "Previously untreated, resectable stage III-IVB head and neck squamous cell carcinoma, predominantly oral cavity and HPV-negative disease",
    issue: "CAMORAL tested two cycles of neoadjuvant camrelizumab plus albumin-bound paclitaxel and platinum, followed by surgery, risk-adapted adjuvant therapy, and up to 15 cycles of camrelizumab, versus upfront surgery and standard risk-adapted adjuvant therapy.",
    organization: "Shanghai Ninth People's Hospital and Chinese academic collaborators; Jiangsu Hengrui Pharmaceuticals; CAMORAL investigators",
    population: "125 patients were randomized: 63 to perioperative chemoimmunotherapy and 62 to standard surgery-based care. Median follow-up was 24.6 months; 82.4% had oral-cavity primaries, 96% were HPV-negative, and 77% had stage IV disease.",
    comparator: "Two neoadjuvant 21-day cycles of camrelizumab plus albumin-bound paclitaxel and carboplatin or cisplatin, surgery, risk-adapted adjuvant radiotherapy or chemoradiotherapy, and camrelizumab maintenance versus upfront surgery followed by risk-adapted adjuvant therapy.",
    endpoint: "Primary endpoint was two-year event-free survival. Secondary endpoints included major pathologic response, pathologic complete response, overall survival, distant-metastasis-free survival, locoregional-recurrence-free survival, and safety.",
    effect: "Two-year EFS was 77.8% (95% CI 63.6-87.0) versus 46.1% (95% CI 31.3-59.6), HR 0.34 (95% CI 0.17-0.68; p=0.001). Major pathologic response was 47.6% and pathologic complete response 25.4% in the experimental arm versus none in control. Two-year OS was 92.0% versus 69.1%, HR 0.25 (95% CI 0.10-0.64), but survival remains immature.",
    whyMatters: "The trial extends the perioperative immunotherapy evidence base in resectable HNSCC and suggests that adding neoadjuvant chemotherapy and prolonged PD-1 blockade may reduce distant failure. It also shows a meaningful toxicity and treatment-burden trade-off.",
    whoAffected: "Patients with resectable locally advanced HNSCC; head-and-neck surgeons; medical and radiation oncologists; pathologists; multidisciplinary tumor boards; and teams coordinating neoadjuvant therapy, surgery, and postoperative care.",
    decisionImpact: "Supports Phase III testing and careful trial-based discussion, not routine substitution for standard surgery-based care. The small China-only Phase II population, predominance of oral-cavity and HPV-negative disease, immature survival, and higher severe toxicity limit immediate practice change.",
    evidenceStrength: "Moderate: randomized multicenter Phase II evidence with a prespecified EFS endpoint and central pathologic review, but only 125 patients, open-label treatment, short follow-up, and no Phase III confirmation.",
    limitations: "Open-label Phase II design; small sample; age imbalance between groups; China-only enrollment; predominantly oral-cavity and HPV-negative disease; median follow-up 24.6 months; five-year outcomes immature; postoperative radiotherapy could be omitted after pathologic complete response only in the experimental arm; quality of life was not a reported endpoint; and the regimen cannot be assumed superior to other perioperative PD-1 strategies.",
    indiaImpact: "No CDSCO authorization for this perioperative camrelizumab regimen, India trial site, guideline recommendation, official launch, India price, reimbursement decision, procurement action, or coordinated implementation pathway was reported or verified. Camrelizumab availability in other markets or indications would not establish this use.",
    cost: "Not applicable as an investigational perioperative regimen. No official regimen price, India price, reimbursement decision, procurement figure, or cost-effectiveness analysis was reported. The strategy adds neoadjuvant chemotherapy and up to 15 camrelizumab cycles to surgery and risk-adapted postoperative care.",
    nextMilestone: "Phase III confirmation; mature five-year EFS and OS; patient-reported and functional outcomes; surgical morbidity and delay analyses; external validation in HPV-positive and non-oral-cavity disease; and regulator, guideline, and India-access review.",
    verification: "Verified from the 12 November 2026 open-access peer-reviewed JAMA Oncology report and cross-checked against ChiCTR2000037980. The publication itself states that Phase III confirmation is warranted.",
    source: "https://jamanetwork.com/journals/jamaoncology/fullarticle/2856378",
    secondarySource: "https://www.chictr.org.cn/showproj.html?proj=60472"
  },
  {
    id: "early-ons-nasopharyngeal-ccrt-2026",
    title: "Early oral nutritional supplementation during nasopharyngeal chemoradiotherapy",
    short: "Early ONS supportive-care trial",
    category: "Supportive care / nutrition / randomized care-delivery evidence",
    status: "published",
    statusLabel: "Randomized trial reduced clinically meaningful weight loss; longer-term and setting-specific evidence pending",
    geography: "Six tertiary hospitals in China; peer-reviewed JAMA Oncology publication",
    date: "12 November 2026",
    cancer: "Newly diagnosed stage II-IVA nasopharyngeal carcinoma receiving concurrent chemoradiotherapy",
    issue: "A multicenter randomized trial compared starting oral nutritional supplementation at chemoradiotherapy initiation with waiting until oral intake remained below 60% of estimated needs for at least three days. All participants received dietary counseling.",
    organization: "Fujian Medical University and collaborating Chinese hospitals; funded by the Chinese Institute of Food Science and Technology-Abbott Foundation of Food Nutrition and Safety",
    population: "236 adults aged 18-70 years were randomized; the prespecified modified intention-to-treat analysis included 216 patients, 107 assigned to early ONS and 109 to routine ONS. All had stage II-IVA nasopharyngeal carcinoma and planned concurrent chemoradiotherapy.",
    comparator: "Oral nutritional supplementation from the start of concurrent chemoradiotherapy versus supplementation after prespecified nutritional decline; both groups received dietary counseling.",
    endpoint: "Primary endpoint was more than 5% weight loss from baseline to chemoradiotherapy completion. Secondary endpoints included nutritional status, grade 3 or higher radiation-induced oral mucositis, quality of life, radiotherapy interruption, and exploratory treatment-period cost utility.",
    effect: "More than 5% weight loss occurred in 65.4% versus 80.7%, RR 0.81 (95% CI 0.68-0.96; p=0.01); the all-randomized analysis was similar, RR 0.78 (95% CI 0.65-0.93). Grade 3 or higher oral mucositis occurred in 14.0% versus 26.6%, RR 0.53 (95% CI 0.30-0.93), but this was a secondary exploratory outcome. Quality of life and radiotherapy interruption did not differ.",
    whyMatters: "Nutrition timing is a practical, lower-technology supportive-care decision that can affect treatment tolerance. The study supports proactive nutritional intervention rather than waiting for established intake failure, while showing that substantial weight loss remained common in both groups.",
    whoAffected: "Patients receiving concurrent chemoradiotherapy for nasopharyngeal carcinoma; radiation and medical oncologists; dietitians; nurses; mucositis-support teams; hospital administrators; and payers evaluating supportive-care pathways.",
    decisionImpact: "Supports early dietitian-led supplementation as a reasonable supportive-care option in similar patients, but not a claim of improved cancer control or long-term survival. Product choice, caloric targets, feeding escalation, comorbidity, and local resource constraints require individualized assessment.",
    evidenceStrength: "Moderate: multicenter randomized evidence with consistent modified-intention-to-treat and all-randomized analyses, but open-label care, post-randomization exclusions and protocol deviations, a short treatment-period horizon, and China-only enrollment.",
    limitations: "Open-label design; 20 randomized patients excluded from the prespecified modified-intention-to-treat analysis; protocol deviations; age above 70 years excluded; only treatment-period outcomes; severe mucositis and economic analyses were exploratory; no difference in quality of life or radiotherapy interruption; no recurrence or survival endpoint; and costs may not transfer across health systems.",
    indiaImpact: "The intervention is potentially implementable in India through oncology nutrition services, but no India site, local validation, formal guideline adoption, reimbursement decision, procurement program, branded product pathway, or official India cost was reported or verified. Local food practices, access to dietitians, and affordability may materially affect implementation.",
    cost: "The exploratory best-case treatment-period analysis reported direct medical costs of US$9,560.56 with early ONS versus US$9,685.23 with routine ONS and 0.1144 versus 0.1132 QALYs. These are study-setting estimates, not official prices; no INR conversion, India price, procurement figure, or transferable long-term cost-effectiveness result was reported.",
    nextMilestone: "Replication in broader populations and health systems; longer-term nutritional, quality-of-life, treatment-completion, recurrence, survival, and economic outcomes; standardized escalation criteria; and India-specific implementation and cost evaluation.",
    verification: "Verified from the 12 November 2026 peer-reviewed JAMA Oncology trial and cross-checked against ClinicalTrials.gov NCT04823468. The mucositis and economic findings are labeled exploratory.",
    source: "https://jamanetwork.com/journals/jamaoncology/fullarticle/2856379",
    secondarySource: "https://clinicaltrials.gov/study/NCT04823468"
  },
  {
    id: "portec4a-molecular-guided-adjuvant-hrqol-2026",
    title: "PORTEC-4a molecular-guided adjuvant treatment toxicity and quality of life",
    short: "PORTEC-4a patient-reported outcomes",
    category: "Care de-escalation / molecular-guided radiotherapy / patient-reported outcomes",
    status: "published",
    statusLabel: "Randomized Phase III secondary outcomes support molecular-guided de-escalation with preserved quality of life",
    geography: "International randomized Phase III trial in Europe and Australia",
    date: "11 November 2026",
    cancer: "High-intermediate-risk early-stage endometrial cancer after surgery",
    issue: "A prespecified PORTEC-4a analysis reported toxicity, health-related quality of life, and sexual-health outcomes after molecular-integrated risk profiling assigned observation, vaginal brachytherapy, or pelvic radiotherapy, compared with standard vaginal brachytherapy for all patients.",
    organization: "PORTEC study group; Leiden University Medical Center and international collaborators",
    population: "564 eligible patients were randomized 2:1 to molecular-profile-guided adjuvant treatment (367) or standard vaginal brachytherapy (197). Patient-reported outcome analyses included 523 patients with a baseline and at least one follow-up questionnaire; median follow-up was 58.1 months.",
    comparator: "Molecular-profile arm: observation for favorable risk, vaginal brachytherapy for intermediate risk, and pelvic external-beam radiotherapy for unfavorable risk; control arm: standard vaginal brachytherapy. In the molecular arm, 46% avoided adjuvant radiotherapy, 40% received vaginal brachytherapy, and 14% received pelvic radiotherapy.",
    endpoint: "Prespecified secondary endpoints included physician-reported adverse events, EORTC QLQ-C30 and EN24 health-related quality-of-life outcomes, and sexual interest, activity, and reasons for inactivity. The previously reported primary endpoint was five-year vaginal recurrence noninferiority.",
    effect: "At treatment completion, grade 1-2 adverse events occurred in 28.3% with molecular-guided care versus 45.2% with standard vaginal brachytherapy (p<0.01); grade 3-4 events did not differ (1.1% versus 0.5%; p=0.46), and treatment-related grade 3-4 events over follow-up were rare (1% versus 2%). HRQoL was comparable between arms and generally within age-matched norms. Sexual interest and activity were similar between arms but lower than normative values; reporting one's own illness as a reason for sexual inactivity declined from 24.2% to 9.2% at three years.",
    whyMatters: "The analysis adds patient-centered evidence to a molecularly guided strategy that can spare nearly half of patients from adjuvant radiation while escalating pelvic treatment for unfavorable biology. It clarifies that de-escalation did not trade lower treatment burden for worse overall quality of life during the reported follow-up.",
    whoAffected: "Patients with surgically treated high-intermediate-risk endometrial cancer; gynecologic oncologists; radiation oncologists; molecular pathology teams; survivorship and sexual-health services; guideline panels; and payers evaluating profiling and radiotherapy pathways.",
    decisionImpact: "Supports shared decision-making and implementation assessment for molecular-integrated adjuvant care, but does not make observation appropriate without the validated PORTEC risk algorithm. The previously reported five-year vaginal-recurrence rate was numerically higher with molecular-guided care (4.5% versus 1.6%) despite meeting the prespecified noninferiority criterion, so recurrence risk, salvage capacity, testing quality, and patient preference remain important.",
    evidenceStrength: "High for the reported toxicity and HRQoL outcomes because they were prespecified within a randomized Phase III trial with 92.7% evaluability and long follow-up; implementation certainty is lower because treatment assignment was open-label, questionnaire response declined over time, subgroup analyses by received treatment were exploratory, and normative comparisons were predominantly Western.",
    limitations: "Open-label treatment assignment; patient-reported outcomes were unavailable for 7.3% and three-year response was 77.9%; questionnaires stopped after recurrence or death; sexual health before cancer diagnosis was unavailable; age-matched norms were mainly Western; received-treatment comparisons were exploratory and nonrandomized; low-grade toxicity differences were concentrated at treatment completion; and the patient-centered analysis does not erase the numerically higher vaginal-recurrence rate or validate unmodified use of the algorithm in other populations.",
    indiaImpact: "No India-specific population, locally validated molecular-integrated risk workflow, guideline adoption, reimbursement decision, procurement action, official profiling price, radiotherapy cost comparison, or implementation program was reported or verified. Transfer to India would require pathology quality assurance, access to POLE/MMR/p53 and additional risk markers, radiation and salvage capacity, and locally relevant HRQoL evidence.",
    cost: "The publication did not report an official treatment or testing price in any currency or an India cost. Molecular profiling can avoid radiotherapy for some patients and intensify it for others, but no new cost-effectiveness estimate, reimbursement decision, or procurement figure was reported in this analysis.",
    nextMilestone: "Guideline interpretation; prospective real-world implementation; external validation of the full molecular-integrated algorithm; locally representative HRQoL and sexual-health data; recurrence and salvage outcomes beyond five years; and health-system cost and access evaluation, including India-specific testing and radiotherapy pathways.",
    verification: "Verified from the 11 November 2026 peer-reviewed British Journal of Cancer report and cross-checked against the PORTEC-4a registry and previously published randomized primary analysis. The HRQoL publication is represented as a prespecified secondary analysis, not a new efficacy trial or regulator action.",
    source: "https://www.nature.com/articles/s41416-026-03642-4",
    secondarySource: "https://clinicaltrials.gov/study/NCT03469674"
  },
  {
    id: "trop2-nmr-dato-dxd-nsclc-biomarker-2026",
    title: "TROP2 normalized membrane ratio as a predictive biomarker for datopotamab deruxtecan",
    short: "TROP2 NMR computational-pathology biomarker",
    category: "Biomarker / computational pathology / exploratory treatment selection",
    status: "published",
    statusLabel: "Peer-reviewed retrospective predictive-biomarker signal; prospective validation and assay approval pending",
    geography: "Global TROPION-Lung01 and TROPION-PanTumor01 trial samples; Nature Medicine publication",
    date: "11 November 2026",
    cancer: "Previously treated advanced or metastatic nonsquamous NSCLC without actionable genomic alterations",
    issue: "Nature Medicine published a computational-pathology analysis of TROP2 subcellular localization in datopotamab deruxtecan trials. A lower TROP2 normalized membrane ratio (NMR), reflecting relatively greater cytoplasmic TROP2 staining, was associated with greater datopotamab deruxtecan benefit, whereas conventional visual TROP2 expression scoring was not predictive.",
    organization: "AstraZeneca; Daiichi Sankyo; Roche Diagnostics; TROPION-Lung01 and TROPION-PanTumor01 investigators",
    population: "Biomarker discovery used 115 evaluable tumor samples from the 180-patient NSCLC cohort of Phase I TROPION-PanTumor01. Retrospective confirmation and optimization used the 352-patient biomarker-evaluable population from randomized Phase III TROPION-Lung01, including 221 patients with nonsquamous tumors and no actionable genomic alteration.",
    comparator: "TROPION-Lung01 randomized datopotamab deruxtecan versus docetaxel. The retrospective analysis compared outcomes by TROP2 NMR status within and across treatment groups; it was not a prospectively biomarker-stratified trial.",
    endpoint: "Exploratory associations with blinded-independent-review progression-free survival, overall survival, objective response, and treatment-by-biomarker interaction; biomarker optimization used multiple quantitative image features, quantiles, and cut points.",
    effect: "In the 221-patient nonsquamous, non-AGA subset, median PFS with datopotamab deruxtecan was 7.2 months in TROP2 NMR-positive versus 4.0 months in NMR-negative tumors (HR 0.40, 95% CI 0.25-0.64); docetaxel PFS was 4.1 versus 4.4 months, with treatment-by-biomarker interaction p=0.0098. Datopotamab deruxtecan ORR was 36.8% versus 22.5%, and median OS was 17.0 versus 10.8 months (HR 0.45, 95% CI 0.29-0.74; interaction p=0.014). These are retrospective subgroup associations, not prospective treatment-effect estimates.",
    whyMatters: "A reproducible predictive biomarker could identify which patients with nonsquamous, non-AGA NSCLC are more likely to benefit from a TROP2-directed antibody-drug conjugate and spare biomarker-negative patients from toxicity and ineffective treatment. The work also provides a clinically anchored test case for AI-assisted subcellular protein quantification.",
    whoAffected: "Patients with previously treated nonsquamous NSCLC without actionable genomic alterations; thoracic oncologists; pathologists and digital-pathology laboratories; biomarker developers; regulators; and payers evaluating companion-diagnostic evidence.",
    decisionImpact: "Does not support routine TROP2 NMR testing or biomarker-selected datopotamab deruxtecan use outside a trial. It supports prospective validation, assay standardization, and regulator review before the score can change treatment selection.",
    evidenceStrength: "Moderate exploratory evidence: peer-reviewed analyses across a discovery cohort and a randomized Phase III trial, with treatment-by-biomarker interactions and mechanistic experiments, but retrospective sample availability, data-driven cut-point development, and no prospective clinical-utility validation.",
    limitations: "Retrospective and exploratory analyses; biomarker-evaluable subsets may differ from the intention-to-treat populations; sample availability and tissue age can introduce selection bias; many feature, quantile, and cut-point combinations were evaluated; the assay and algorithm are not an approved companion diagnostic; external and prospective validation are pending; applicability to squamous or actionable-driver NSCLC, other tumor types, and other TROP2 ADCs is unknown; and no randomized strategy trial has shown that NMR-guided treatment improves outcomes.",
    indiaImpact: "No CDSCO authorization for a TROP2 NMR companion diagnostic, validated India laboratory workflow, India-specific analytical or clinical validation, reimbursement decision, procurement action, official assay price, or announced India launch was reported or verified. Availability of digital pathology or datopotamab deruxtecan for other uses would not establish this biomarker pathway.",
    cost: "Not applicable as an investigational biomarker-selection strategy. No official assay price, incremental workflow cost, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Prospective validation in AVANZAR, TROPION-Lung07, TROPION-Lung10, and the NMR-positive TROPION-Lung17 trial; analytical validation and regulator review of the VENTANA TROP2 RxDx device; prespecified clinical-utility evidence; and reproducibility across laboratories, scanners, tissue-processing workflows, tumor types, and TROP2-directed ADCs.",
    verification: "Verified from the 11 November 2026 peer-reviewed Nature Medicine report. Trial identity, randomized comparator, and intended population were cross-checked against ClinicalTrials.gov NCT04656652 and NCT03401385; the earlier IASLC and sponsor disclosures corroborate that the signal was previously conference-only and remains exploratory.",
    source: "https://www.nature.com/articles/s41591-026-04716-9",
    secondarySource: "https://clinicaltrials.gov/study/NCT04656652"
  },
  {
    id: "dynasty-breast02-trastuzumab-pamirtecan-her2-low-2026",
    title: "DYNASTY-Breast02 trastuzumab pamirtecan in HR-positive, HER2-low metastatic breast cancer",
    short: "DYNASTY-Breast02 modest PFS and ILD signal",
    category: "Mixed Phase III evidence / antibody-drug conjugate",
    status: "negative",
    statusLabel: "PFS-positive Phase III topline; modest benefit, immature OS, and severe ILD concern",
    geography: "Global randomized Phase III trial; sponsor update from Germany",
    date: "3 November 2026",
    cancer: "Chemotherapy-naive HR-positive, HER2-low unresectable or metastatic breast cancer after endocrine progression",
    issue: "BioNTech reported that trastuzumab pamirtecan met the Phase III progression-free-survival endpoint versus investigator-choice chemotherapy, but characterized the benefit as modest and the likely patient benefit as limited in the current treatment landscape. Interstitial lung disease was more frequent than in prior studies, including severe and fatal events in a small proportion; overall survival remains immature.",
    organization: "BioNTech; Duality Biologics; DYNASTY-Breast02 investigators",
    population: "Adults with HR-positive, HER2-low unresectable or metastatic breast cancer who had progressed after endocrine therapy and had not received chemotherapy for metastatic disease. The current public disclosure did not report the randomized or analyzed sample size.",
    comparator: "Trastuzumab pamirtecan, an investigational HER2-directed antibody-drug conjugate, versus investigator-choice chemotherapy.",
    endpoint: "Primary endpoint was progression-free survival; overall survival and safety were also assessed.",
    effect: "The PFS endpoint was statistically significant, but the hazard ratio, confidence interval, p value, absolute medians, response rate, and duration of response were not reported. Overall survival was immature. Numerical ILD incidence and grade distribution were not reported.",
    whyMatters: "A statistically positive pivotal trial does not automatically establish a clinically useful option. The sponsor's limited-benefit assessment and severe ILD signal may alter filing, development, and benefit-risk decisions for this ADC.",
    whoAffected: "Patients with endocrine-resistant HR-positive, HER2-low metastatic breast cancer; breast oncologists; pulmonary and supportive-care teams; regulators; trial participants; guideline panels; and ADC developers.",
    decisionImpact: "Does not support routine use or a direct cross-trial comparison with authorized HER2-directed ADCs. Full absolute efficacy and ILD data are needed before judging whether the benefit-risk profile supports a filing or further development.",
    evidenceStrength: "Moderate pending full disclosure: randomized Phase III evidence with a statistically significant primary endpoint, but only sponsor topline reporting and an explicitly modest, potentially limited clinical benefit.",
    limitations: "Press-release-only topline result; sample size, effect estimates, follow-up, response, quality of life, treatment exposure, discontinuation, detailed safety, ILD incidence, adjudication, management, and subgroup results were not reported. OS is immature, and the regimen is investigational.",
    indiaImpact: "No CDSCO authorization, India filing, official launch date, India price, reimbursement decision, procurement action, India subgroup result, or India-specific ILD-management pathway was reported or verified.",
    cost: "Not applicable as an unapproved investigational regimen. No official commercial or India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Full scientific presentation or publication; numerical PFS, OS, response, quality-of-life, and ILD analyses; regulator discussions and any filing decision; and clarification of the program's future development.",
    verification: "Verified from BioNTech's 3 November 2026 corporate update and the sponsor's 26 October topline release, and cross-checked against ClinicalTrials.gov NCT06018337. BioNTech stated that it and DualityBio were discussing next steps and potential BLA plans.",
    source: "https://www.globenewswire.com/news-release/2026/11/03/3394017/0/en/biontech-announces-third-quarter-2026-financial-results-and-corporate-update.html",
    secondarySource: "https://clinicaltrials.gov/study/NCT06018337"
  },
  {
    id: "darovasertib-crizotinib-mum-nda-2026",
    title: "Darovasertib plus crizotinib NDA submitted for metastatic uveal melanoma",
    short: "Darovasertib combination US NDA submission",
    category: "Regulatory filing / targeted combination",
    status: "regulatory",
    statusLabel: "US NDA submitted under RTOR; not FDA acceptance or approval",
    geography: "United States filing; clinical evidence from multinational uveal-melanoma studies",
    date: "3 November 2026",
    cancer: "Metastatic uveal melanoma",
    issue: "IDEAYA disclosed that it completed an NDA submission in the third quarter for darovasertib plus crizotinib in metastatic uveal melanoma under FDA's Real-Time Oncology Review program. The disclosure is a filing milestone, not confirmation of filing acceptance, priority review, an action date, or approval.",
    organization: "IDEAYA Biosciences; OptimUM investigators",
    population: "The filing is intended to support metastatic uveal melanoma. IDEAYA's current update cites Phase II OptimUM-01 results in 101 HLA-A*02:01-positive patients, including treatment-naive patients and second-line patients after tebentafusp, alongside randomized OptimUM-02 evidence in treatment-naive HLA-A*02:01-negative disease.",
    comparator: "Darovasertib plus crizotinib was evaluated without a concurrent control in OptimUM-01 and against investigator-choice therapy in the randomized OptimUM-02 study.",
    endpoint: "OptimUM-01 assessed antitumor activity and safety; OptimUM-02 evaluates progression-free survival by blinded independent central review and investigator assessment, with response, survival, and safety outcomes. The exact NDA evidence package and proposed label were not publicly posted.",
    effect: "The 3 November filing update did not provide a complete NDA efficacy table, confidence intervals, or pooled safety analysis. It states that OptimUM-02 produced a statistically significant median-PFS improvement and that OptimUM-01 included 101 HLA-A*02:01-positive patients; full filing-review conclusions are not yet available.",
    whyMatters: "Metastatic uveal melanoma has limited systemic options, particularly outside the HLA-A*02:01 population eligible for tebentafusp. A completed NDA moves a biomarker-spanning targeted combination into formal US regulatory consideration.",
    whoAffected: "Patients with metastatic uveal melanoma; ocular and medical oncologists; HLA-testing services; regulators; guideline panels; payers; and centers treating this rare cancer.",
    decisionImpact: "Triggers regulatory monitoring and preparation for possible label, testing, safety, and access requirements. It does not change routine care before FDA action and should not be represented as filing acceptance or approval.",
    evidenceStrength: "Moderate-to-high for the filing milestone because it is an official sponsor disclosure under RTOR; the clinical evidence combines single-arm Phase II and randomized Phase II data, but the FDA review and proposed label remain unresolved.",
    limitations: "No FDA acceptance notice, priority-review designation, action date, approval, label, regulator assessment, complete integrated efficacy or safety table, quality-of-life result, commercial price, or reimbursement decision was reported. Sponsor interpretation cannot substitute for FDA review.",
    indiaImpact: "No CDSCO filing or authorization, official India launch date, India price, reimbursement decision, procurement action, India trial result, or access program was reported or verified.",
    cost: "Not applicable before approval. No official US or India commercial price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "FDA filing acceptance and review classification, any action date, regulator requests, final label and safety requirements, FDA decision, full OptimUM evidence publication, and any official India filing or access action.",
    verification: "Verified from IDEAYA's 3 November 2026 official corporate update. The underlying study context was cross-checked against the official OptimUM trial program and ClinicalTrials.gov; RTOR participation was not interpreted as approval or a guaranteed review outcome.",
    source: "https://ir.ideayabio.com/2026-11-03-IDEAYA-Biosciences-Reports-Financial-Results-for-the-Third-Quarter-2026-and-Provides-a-Business-Update",
    secondarySource: "https://clinicaltrials.gov/study/NCT05987332"
  },
  {
    id: "optimum-010-neoadjuvant-darovasertib-closure-2026",
    title: "OptimUM-010 neoadjuvant darovasertib Phase III trial closed",
    short: "OptimUM-010 enrollment stopped",
    category: "Trial operations / randomized evidence gap",
    status: "negative",
    statusLabel: "Enrollment stopped for site activation and recruitment challenges; not efficacy futility",
    geography: "Planned multinational Phase III trial; sponsor decision from the United States",
    date: "3 November 2026",
    cancer: "Primary, nonmetastatic uveal melanoma eligible for definitive local therapy",
    issue: "IDEAYA decided to stop enrollment and close the Phase III OptimUM-010 trial because of ongoing site-activation and enrollment challenges. The closure removes a planned randomized test of neoadjuvant darovasertib before local therapy; the company did not attribute the decision to efficacy futility or a safety signal.",
    organization: "IDEAYA Biosciences; OptimUM-010 investigators",
    population: "The trial planned to enroll approximately 450 adults with primary nonmetastatic uveal melanoma who were candidates for plaque brachytherapy or enucleation.",
    comparator: "Neoadjuvant darovasertib followed by definitive local therapy versus immediate local therapy.",
    endpoint: "The trial was designed to evaluate eye preservation and visual or local-treatment outcomes alongside safety and disease-control measures. No Phase III outcome analysis was reported because enrollment is being stopped.",
    effect: "Not reported and not applicable as a completed comparative result. The sponsor estimated $100 million to $125 million in savings from closure and said resources would be reallocated; this is an operational estimate, not a clinical effect.",
    whyMatters: "Closing the randomized study leaves uncertainty about whether tumor shrinkage seen in the nonrandomized OptimUM-09 program translates into better eye preservation, vision, local control, metastasis prevention, or survival than immediate standard local therapy.",
    whoAffected: "Patients with newly diagnosed primary uveal melanoma; ocular oncologists; radiation and surgical teams; trial participants and sites; guideline panels; payers; and developers of neoadjuvant eye-preservation strategies.",
    decisionImpact: "Reduces the near-term prospect of randomized evidence for neoadjuvant darovasertib. Planned guideline submissions based on OptimUM-09 should be interpreted as nonrandomized evidence and cannot establish comparative benefit.",
    evidenceStrength: "High for the closure decision because it is an official sponsor announcement; no evidence supports an efficacy or safety conclusion from the closure itself.",
    limitations: "Operational sponsor disclosure without enrollment count, participant disposition, regional site detail, outcome analysis, or independent assessment. The related OptimUM-09 evidence is nonrandomized, and guideline consideration is not authorization, reimbursement, or comparative proof.",
    indiaImpact: "No India site status, CDSCO authorization, India guideline action, official launch date, India price, reimbursement decision, procurement action, or local eye-preservation pathway was reported or verified.",
    cost: "Not applicable to the closed investigational trial. The reported $100 million to $125 million savings is a sponsor program estimate, not a treatment price or health-system cost-effectiveness result; no India cost was reported.",
    nextMilestone: "Registry closure and participant-disposition updates; publication of any accrued safety or outcome data; peer-reviewed OptimUM-09 results; guideline-panel decisions; and new randomized evidence capable of testing eye preservation and visual outcomes.",
    verification: "Verified from IDEAYA's 3 November 2026 official update and cross-checked against the OptimUM-010 trial description. The stated reason was site activation and enrollment difficulty, not a data-monitoring futility or safety recommendation.",
    source: "https://ir.ideayabio.com/2026-11-03-IDEAYA-Biosciences-Reports-Financial-Results-for-the-Third-Quarter-2026-and-Provides-a-Business-Update",
    secondarySource: "https://www.optimum-trials.com/10/"
  },
  {
    id: "neolipa-ruxotemitide-pembrolizumab-melanoma-2026",
    title: "NeoLIPA ruxotemitide plus pembrolizumab before melanoma surgery",
    short: "NeoLIPA Phase II pCR-threshold signal",
    category: "Press-release-only early-phase signal / intratumoral immunotherapy",
    status: "conference",
    statusLabel: "Single-arm Phase II met prespecified pCR threshold; exact result not yet disclosed",
    geography: "Two-site investigator-initiated trial in Norway",
    date: "3 November 2026",
    cancer: "Resectable stage III or IV melanoma",
    issue: "Lytix reported that the investigator-initiated NeoLIPA trial met its pathological complete-response endpoint after intratumoral ruxotemitide plus pembrolizumab before surgery. The exact pCR rate, evaluable population, confidence interval, recurrence outcomes, and detailed safety results were not disclosed.",
    organization: "Oslo University Hospital; Lytix Biopharma; NeoLIPA investigators",
    population: "Planned enrollment of 27 adults with resectable stage III or IV melanoma at two Norwegian sites.",
    comparator: "No concurrent control. Ruxotemitide was injected into a tumor lesion with systemic pembrolizumab before definitive surgery; the design used a historical pembrolizumab-alone benchmark.",
    endpoint: "Primary endpoint was pathological complete response. The prespecified success rule required at least 40% pCR and the lower bound of the 95% confidence interval to exceed a 20% historical benchmark.",
    effect: "The sponsor stated that the primary endpoint was met, but did not report the exact pCR proportion, numerator and denominator, 95% confidence interval, major pathological response, event-free survival, recurrence, overall survival, or numerical safety outcomes.",
    whyMatters: "An intratumoral agent that increases pathological response to neoadjuvant PD-1 therapy could support a randomized melanoma program, but pathological response from a small single-arm study is not yet evidence of longer event-free or overall survival.",
    whoAffected: "Patients with resectable stage III or IV melanoma; melanoma oncologists; surgeons; interventional teams delivering intratumoral therapy; pathologists; trial designers; and regulators.",
    decisionImpact: "Supports full-data review and the proposed randomized Phase III comparison, not routine use or surgery omission. The historical benchmark cannot substitute for a concurrent randomized pembrolizumab control.",
    evidenceStrength: "Low-to-moderate: prespecified endpoint success in an investigator-initiated Phase II study, but small, open label, single arm, press-release-only, and without the numerical endpoint result.",
    limitations: "Exact efficacy, confidence interval, evaluable sample, follow-up, recurrence, survival, surgery outcomes, treatment exposure, discontinuation, and detailed adverse-event rates were not reported. Historical-control assumptions and two-site Norwegian enrollment limit causal interpretation and generalizability.",
    indiaImpact: "No India site, CDSCO authorization, India filing, official launch date, India price, reimbursement decision, procurement action, India-specific outcome, or intratumoral-delivery pathway was reported or verified.",
    cost: "Not applicable as an unapproved investigational regimen. No official commercial or India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Full conference presentation or publication; exact pCR and confidence interval; recurrence, event-free-survival, surgical, and detailed safety data; registry results posting; and initiation of the planned randomized Phase III study.",
    verification: "Verified from Lytix Biopharma's 3 November 2026 official release and cross-checked against CTIS 2023-508649-42-00 and ClinicalTrials.gov NCT06651151. The company reported no new safety signal but provided no numerical safety table.",
    source: "https://news.cision.com/lytix-biopharma-asa/r/lytix-biopharma-announces-ruxotemitide-plus-pembrolizumab-meets-primary-endpoint-in-phase-ii-neolipa%2Cc4418925",
    secondarySource: "https://clinicaltrials.gov/study/NCT06651151"
  },
  {
    id: "iov-lun-202-lifileucel-biomarker-nsclc-2026",
    title: "IOV-LUN-202 lifileucel and retrospective biomarker enrichment in nonsquamous NSCLC",
    short: "IOV-LUN-202 precision-TIL Phase II signal",
    category: "Press-release-only Phase II signal / biomarker-guided cell therapy",
    status: "conference",
    statusLabel: "Expanded single-arm Phase II dataset; retrospective subgroup requires prospective validation",
    geography: "Multinational Phase II trial; sponsor disclosure from the United States",
    date: "29 October 2026",
    cancer: "Previously treated metastatic nonsquamous non-small cell lung cancer without EGFR, ALK, or ROS1 alterations",
    issue: "Iovance reported an expanded 69-patient IOV-LUN-202 dataset for one-time lifileucel after platinum chemotherapy and immune-checkpoint inhibition. The overall response rate remained near the earlier estimate, while responses clustered in a retrospectively defined KRAS-wild-type, HER2-wild-type, ever-smoker subgroup that will now be tested prospectively in the POSITILITY cohort.",
    organization: "Iovance Biotherapeutics; IOV-LUN-202 investigators",
    population: "Sixty-nine treated adults in Cohorts 1 and 2 with metastatic nonsquamous NSCLC after progression on or after platinum chemotherapy and immune-checkpoint inhibitor therapy. The analysis excluded EGFR-, ALK-, and ROS1-driven disease and included 22 patients in the retrospectively defined biomarker-enriched subgroup.",
    comparator: "No concurrent control. All patients received tumor harvest, nonmyeloablative cyclophosphamide-fludarabine lymphodepletion, a single autologous lifileucel infusion, and interleukin-2 support.",
    endpoint: "Registered primary endpoint is central-review objective response rate by RECIST 1.1 for Cohorts 1 and 2. Secondary endpoints include complete response, duration of response, disease control, progression-free survival, overall survival, and adverse events.",
    effect: "Overall ORR was 24.6% (17/69), including 15 confirmed responses and two unconfirmed partial responses awaiting confirmation. ORR was 43.3% (13/30) in KRAS-wild-type versus 11.4% (4/35) in KRAS-mutant disease. In the post hoc KRAS-wild-type, HER2-wild-type, ever-smoker subgroup, ORR was 59.1% (13/22), including both complete responses. Confidence intervals, response duration, PFS, OS, and comparative effect estimates were not reported.",
    whyMatters: "A reproducible biomarker could focus a complex autologous TIL pathway on patients most likely to respond and make cell-therapy development more feasible in lung cancer. The current association is hypothesis-generating because the subgroup was derived retrospectively from a small, single-arm dataset.",
    whoAffected: "Patients with previously treated metastatic nonsquamous NSCLC; thoracic oncologists; molecular laboratories; surgeons and interventional teams obtaining tumor tissue; cell-therapy centers; regulators; payers; and health systems planning manufacturing and inpatient support.",
    decisionImpact: "Supports enrollment in the prospective POSITILITY cohort and review of the completed broader dataset, not routine biomarker-selected lifileucel use. KRAS, HER2, and smoking history should not be used outside a trial to select TIL therapy until the enrichment rule and clinical benefit are prospectively validated.",
    evidenceStrength: "Low-to-moderate: an expanded prospective multicenter Phase II cohort with ongoing independent radiology review and a stable overall response estimate, but no randomized comparator and a small retrospective biomarker subgroup reported only by the sponsor.",
    limitations: "Press-release-only analysis; open-label nonrandomized design; two of 17 responses were unconfirmed; the enrichment rule was developed retrospectively; subgroup confidence intervals and multiplicity controls were not reported; four patients lacked KRAS assessment; response duration, PFS, OS, quality of life, detailed safety, treatment-related mortality, manufacturing failure, and attrition were not numerically reported. The registry has no posted results, and lifileucel remains investigational in NSCLC.",
    indiaImpact: "No Indian trial site was listed in the current registry record, and no CDSCO authorization, India filing, official launch date, India price, reimbursement decision, procurement action, local manufacturing pathway, or India-specific outcome was reported or verified for lifileucel in NSCLC.",
    cost: "Not reported for this investigational use. The pathway requires tumor procurement, individualized manufacturing, lymphodepleting chemotherapy, cell infusion, interleukin-2, and specialized supportive care; no official India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "Prospective POSITILITY enrollment beginning in November 2026; confirmation of the two unconfirmed responses; final approximately 80-patient Cohorts 1 and 2 dataset; response-duration, survival, safety, manufacturing, and attrition results; FDA feedback on registrational design; and the planned 2027 supplemental BLA if supported.",
    verification: "Verified from Iovance's 29 October 2026 official release and cross-checked against ClinicalTrials.gov NCT04614103. The registry confirms the prospective, open-label, nonrandomized Phase II design, central-review ORR primary endpoint, cell-therapy workflow, and absence of posted results. The release states that safety remained consistent with prior reports after reduced-dose lymphodepletion but provides no numerical safety data.",
    source: "https://www.globenewswire.com/news-release/2026/10/29/3391108/0/en/iovance-reports-updated-iov-lun-202-results-and-adds-precision-til-strategy-for-second-line-metastatic-non-small-cell-lung-cancer-mnsclc.html",
    secondarySource: "https://clinicaltrials.gov/study/NCT04614103"
  },
  {
    id: "liger-hn1-petosemtamab-pembrolizumab-hnscc-2026",
    title: "LiGeR-HN1 petosemtamab plus pembrolizumab in first-line PD-L1-positive HNSCC",
    short: "LiGeR-HN1 OS/ORR-positive Phase III topline",
    category: "Press-release-only pivotal signal / EGFR-LGR5 bispecific",
    status: "conference",
    statusLabel: "OS- and ORR-positive Phase III interim result; full dataset not yet presented",
    geography: "Global randomized multicenter trial; sponsor disclosure from Denmark",
    date: "28 October 2026",
    cancer: "First-line recurrent or metastatic PD-L1-positive head and neck squamous cell carcinoma, regardless of HPV status",
    issue: "Genmab reported that petosemtamab plus pembrolizumab met both primary endpoints at the first independent interim analysis versus pembrolizumab alone. The chemotherapy-free combination reduced the risk of death by 50% and increased the odds of objective response, but medians, response proportions, follow-up, exposure, discontinuation, patient-reported outcomes, and subgroup results have not yet been disclosed.",
    organization: "Genmab; LiGeR-HN1 investigators",
    population: "Adults receiving first-line treatment for recurrent or metastatic PD-L1-positive HNSCC, regardless of HPV status. The public sponsor release did not report the randomized or analyzed sample size.",
    comparator: "Petosemtamab, an investigational IgG1 bispecific antibody targeting EGFR and LGR5, plus pembrolizumab versus pembrolizumab alone, randomized 1:1.",
    endpoint: "Co-primary endpoints were overall survival and objective response rate; key secondary endpoints include progression-free survival, duration of response, time to response, safety, and patient-reported outcomes.",
    effect: "Overall survival HR 0.50 (95% CI 0.37-0.67; p<0.0001). Objective-response odds ratio 3.17 (95% CI 2.06-4.89; p<0.0001). Median OS, ORR percentages, PFS, duration of response, follow-up, and patient-reported outcomes were not reported.",
    whyMatters: "A large survival effect from a chemotherapy-free first-line combination could change treatment selection for PD-L1-positive recurrent or metastatic HNSCC if the full efficacy, safety, and quality-of-life dataset confirms a favorable benefit-risk profile.",
    whoAffected: "Patients with PD-L1-positive recurrent or metastatic HNSCC; head-and-neck oncologists; biomarker laboratories; infusion services; regulators; guideline panels; payers; and systems planning bispecific-antibody delivery.",
    decisionImpact: "Supports regulator engagement and full-data review, not routine use before authorization. Treatment decisions still require absolute survival, response, toxicity, quality-of-life, subgroup, and exposure data and clarification of the enrolled PD-L1 threshold.",
    evidenceStrength: "Moderate pending full disclosure: randomized global Phase III evidence with statistically significant dual primary endpoints and an independently monitored interim analysis, but only sponsor topline reporting is public.",
    limitations: "Press-release-only topline result; open-label design; public sample size, follow-up, medians, absolute response rates, PFS, duration of response, patient-reported outcomes, treatment exposure, discontinuation, detailed adverse-event rates, and subgroup results were not reported. Petosemtamab is investigational and no regulator has authorized this combination.",
    indiaImpact: "No CDSCO authorization, India filing, official launch date, India price, reimbursement decision, procurement action, India subgroup result, PD-L1 implementation pathway, or local delivery-capacity assessment was reported or verified.",
    cost: "Not applicable as an unapproved investigational regimen. No official commercial price, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Full presentation and peer-reviewed publication; regulator submissions and decisions; absolute OS and ORR results; PFS, duration-of-response, quality-of-life, subgroup, exposure, and detailed safety analyses; and any official India authorization or access action.",
    verification: "Verified from Genmab's 28 October 2026 official release and cross-checked against the registered Phase III design, NCT06525220. Genmab reported that safety was consistent with the known profiles of the individual agents and that no new safety signal was identified, but numerical safety data were not reported.",
    source: "https://www.us.genmab.com/company/news/press-releases/genmab-announces-statistically-significant-clinically-meaningful-improvement-in-overall-survival-and-objective-response-with-petosemtamab-combination-at-first-interim-analysis-in-first-line-r-m-patients-with-pd-l1-head-and-neck-cancer-2026-10",
    secondarySource: "https://clinicaltrials.gov/study/NCT06525220"
  },
  {
    id: "impactmf-imetelstat-myelofibrosis-discontinued-2026",
    title: "IMpactMF imetelstat trial discontinued for overall-survival futility",
    short: "IMpactMF Phase III discontinued",
    category: "Negative pivotal trial / development discontinuation",
    status: "negative",
    statusLabel: "Independent DMC futility recommendation; trial discontinued before numerical efficacy disclosure",
    geography: "Global multicenter trial; sponsor disclosure from the United States",
    date: "28 October 2026",
    cancer: "Intermediate-2 or high-risk myelofibrosis relapsed or refractory to a JAK inhibitor",
    issue: "Geron discontinued the Phase III IMpactMF trial after its independent data monitoring committee advised that the study was unlikely to meet the primary overall-survival endpoint. No numerical efficacy result was disclosed, and the sponsor reported no new safety signal requiring additional monitoring.",
    organization: "Geron Corporation; IMpactMF independent data monitoring committee and investigators",
    population: "327 adults with intermediate-2 or high-risk myelofibrosis relapsed or refractory to a JAK inhibitor and enrolled in the randomized open-label trial.",
    comparator: "Imetelstat 9.4 mg/kg intravenously every three weeks versus best available therapy, randomized 2:1.",
    endpoint: "Primary endpoint was overall survival; registered secondary outcomes include symptom response, spleen-volume response, progression-free survival, patient-reported outcomes, and safety.",
    effect: "The independent DMC concluded that the trial was unlikely to meet the primary OS endpoint. Hazard ratio, confidence interval, p value, median OS, event count, symptom response, spleen response, PFS, and subgroup results were not reported.",
    whyMatters: "The discontinuation removes a potential disease-modifying survival strategy for a high-risk post-JAK-inhibitor population with limited options and prevents an unquantified earlier Phase II survival signal from being treated as confirmatory evidence.",
    whoAffected: "Patients with relapsed or refractory intermediate-2 or high-risk myelofibrosis; hematologists; transplant teams; trial participants; regulators; guideline panels; and developers of post-JAK-inhibitor therapies.",
    decisionImpact: "Does not support imetelstat use for relapsed or refractory myelofibrosis and should redirect decisions toward authorized therapies, transplantation when appropriate, and other trials. It does not alter imetelstat's separate lower-risk MDS authorization.",
    evidenceStrength: "High for the discontinuation decision because it followed an independent DMC review in a 327-patient randomized Phase III trial; low for estimating treatment effect because no numerical efficacy data have been disclosed.",
    limitations: "Sponsor announcement without the interim-analysis dataset, statistical boundary, event count, follow-up, efficacy estimates, detailed safety, subgroup results, or peer-reviewed report. The exact reason the observed data failed the futility criterion cannot yet be independently assessed.",
    indiaImpact: "No CDSCO authorization for imetelstat in myelofibrosis, India-specific result, launch date, price, reimbursement decision, procurement action, or trial-discontinuation implementation notice was reported or verified.",
    cost: "Not applicable for the discontinued investigational myelofibrosis use. No official India indication-specific price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Full efficacy and safety analysis, scientific presentation or peer-reviewed publication, registry status update, participant follow-up plan, and clarification of any regulatory or development consequences outside lower-risk MDS.",
    verification: "Verified from Geron's 28 October 2026 official release and cross-checked against ClinicalTrials.gov NCT04576156 and the registered randomized design. The sponsor reported no new safety signal that changed imetelstat's known profile or required additional monitoring.",
    source: "https://ir.geron.com/news-releases/news-release-details/geron-corporation-provides-update-phase-3-impactmf-clinical",
    secondarySource: "https://clinicaltrials.gov/study/NCT04576156"
  },
  {
    id: "dsee-crc-functional-precision-medicine-protocol-2026",
    title: "DSEE-CRC randomized functional precision medicine trial",
    short: "DSEE-CRC tumoroid-guided treatment protocol",
    category: "Emerging diagnostic and care-delivery model / functional precision medicine",
    status: "conference",
    statusLabel: "Peer-reviewed randomized trial protocol; recruiting, no outcome data",
    geography: "Norway-led randomized trial with Norwegian and Swedish partners",
    date: "28 October 2026",
    cancer: "Chemotherapy-refractory metastatic colorectal cancer with a biopsy-accessible lesion",
    issue: "A peer-reviewed protocol describes a randomized study testing whether patient-derived tumoroid drug-sensitivity reports can guide later-line therapy more effectively than standard trifluridine-tipiracil plus bevacizumab. The development is decision-relevant as a combined in-vitro-diagnostic and treatment-selection model, but no clinical outcome has been reported.",
    organization: "Akershus University Hospital; University of Oslo; Oncosyne; Clinical Trial Consultants AB; DSEE-CRC investigators",
    population: "Planned enrollment of 75 adults with unresectable metastatic colorectal cancer, at least one biopsy-accessible liver, peritoneal, or superficial lymph-node metastasis, and failure of standard first- and second-line chemotherapy before randomization.",
    comparator: "Patient-derived tumoroid testing against more than 20 anticancer drugs with treatment guided by a ranked drug-sensitivity report versus trifluridine-tipiracil plus bevacizumab; randomization 2:1.",
    endpoint: "Primary objective is diagnostic performance of the tumoroid-guided approach. Clinical endpoints include disease control at prespecified intervals, progression-free survival, overall survival, safety, quality of life, and cost-effectiveness.",
    effect: "Not reported. This is a study protocol; recruitment is ongoing and no diagnostic-performance, response, disease-control, PFS, OS, safety, quality-of-life, or cost-effectiveness result is available.",
    whyMatters: "A randomized test of functional drug sensitivity could move precision oncology beyond genomic matching and change later-line treatment selection, but only if the assay is feasible, timely, reproducible, clinically beneficial, and cost-effective.",
    whoAffected: "Patients with refractory metastatic colorectal cancer and accessible lesions; medical oncologists; interventional biopsy teams; pathology and organoid laboratories; diagnostic regulators; payers; and health systems evaluating individualized treatment workflows.",
    decisionImpact: "Identifies a trial and future evidence milestone, not a deployable diagnostic standard. Routine tumoroid-guided prescribing should not change until diagnostic performance, comparative clinical benefit, safety, turnaround time, and cost-effectiveness are reported.",
    evidenceStrength: "Low for clinical effectiveness because this is a peer-reviewed protocol without results; stronger for design transparency because the randomized comparator, diagnostic workflow, clinical outcomes, and regulatory framework are prespecified.",
    limitations: "No outcome data; small planned sample; open-label, single-country clinical implementation; biopsy and culture feasibility may select patients and delay treatment; the investigational arm can assign heterogeneous drugs; assay reproducibility and external validity remain unproven. Several authors have roles in or founded Oncosyne.",
    indiaImpact: "No India site, local validation, CDSCO authorization, laboratory pathway, official launch date, India price, reimbursement decision, procurement action, or India-specific cost-effectiveness evidence was reported or verified.",
    cost: "Not reported. The trial plans a cost-effectiveness analysis, but no assay cost, treatment cost, India price, reimbursement decision, or procurement figure is yet available.",
    nextMilestone: "Recruitment completion; assay-success and turnaround reporting; randomized diagnostic-performance, disease-control, PFS, OS, safety, quality-of-life, and cost-effectiveness results; external validation; and any regulator or payer assessment.",
    verification: "Verified from the peer-reviewed BMC Cancer protocol published 28 October 2026 and cross-checked against ClinicalTrials.gov NCT07171554. The trial is recruiting and no results are posted.",
    source: "https://link.springer.com/article/10.1186/s12885-026-17265-8",
    secondarySource: "https://clinicaltrials.gov/study/NCT07171554"
  },
  {
    id: "keynote-c93-pembrolizumab-dmmr-endometrial-2026",
    title: "KEYNOTE-C93 first-line pembrolizumab monotherapy in dMMR endometrial cancer",
    short: "KEYNOTE-C93 chemo-free Phase III",
    category: "Investigational biomarker-selected immunotherapy",
    status: "conference",
    statusLabel: "PFS-positive randomized Phase III with simultaneous publication; OS not significant at this analysis",
    geography: "Global multicenter trial; ESMO Congress 2026 presentation in Madrid",
    date: "26 October 2026",
    cancer: "Mismatch repair-deficient advanced or recurrent endometrial cancer without prior systemic chemotherapy for advanced disease",
    issue: "Pembrolizumab monotherapy prolonged progression-free survival and reduced severe treatment-related toxicity versus carboplatin-paclitaxel in dMMR advanced or recurrent endometrial cancer. Overall survival was a dual primary endpoint and was not statistically significant at this analysis.",
    organization: "Merck; ENGOT; GOG Foundation; KEYNOTE-C93 investigators",
    population: "299 patients with dMMR advanced or recurrent endometrial cancer who had not received systemic chemotherapy for advanced disease or had recurrence after prior adjuvant therapy; 149 received pembrolizumab and 150 were assigned to chemotherapy, with 144 treated in the chemotherapy arm.",
    comparator: "Pembrolizumab 400 mg every six weeks for up to 18 cycles versus carboplatin plus paclitaxel every three weeks for six cycles.",
    endpoint: "Dual primary endpoints were BICR-assessed progression-free survival and overall survival; objective response and duration of response were secondary endpoints.",
    effect: "Median PFS was 38.2 months (95% CI 17.9-not reached) versus 8.4 months (95% CI 6.8-10.4), HR 0.57 (95% CI 0.42-0.79; p=0.0002); 36-month PFS was 52.8% versus 30.0%. OS was not statistically significant, HR 0.77 (95% CI 0.52-1.15; p=0.1000), with medians not reached and 36-month OS 70.7% versus 62.0%. ORR was 64.1% versus 62.1% and was not formally tested; complete response was 33.8% versus 26.2%.",
    whyMatters: "A chemotherapy-free first-line option could reduce treatment burden for a biomarker-defined group while improving disease control. The result also sharpens the distinction between pembrolizumab monotherapy and already authorized first-line pembrolizumab-plus-chemotherapy regimens.",
    whoAffected: "Patients with dMMR advanced or recurrent endometrial cancer; gynecologic oncologists; mismatch-repair testing laboratories; regulators; guideline panels; infusion services; and payers.",
    decisionImpact: "Supports regulatory and guideline review of first-line pembrolizumab monotherapy for this exact dMMR population. It does not establish an overall-survival advantage, apply to pMMR disease, or expand the current monotherapy label without regulator action.",
    evidenceStrength: "High for the PFS comparison because this was a 299-patient randomized Phase III trial with blinded independent review, a statistically significant primary PFS result, detailed numerical safety reporting, and simultaneous peer-reviewed publication.",
    limitations: "Open-label design; OS remains immature and was not statistically significant; response rate was not formally tested; long-term immune toxicity, quality of life, subsequent therapy, and regulator review remain relevant. Existing pembrolizumab approvals in endometrial cancer cover different combinations or later-line monotherapy circumstances.",
    indiaImpact: "No CDSCO authorization for this exact first-line monotherapy use, official India launch date, India price, reimbursement decision, procurement action, India subgroup result, or implementation pathway was verified.",
    cost: "Not reported for this regimen. No official India indication-specific price, net price, reimbursement decision, procurement figure, or cost-effectiveness result was identified.",
    nextMilestone: "Mature OS and quality-of-life analyses, regulatory submissions and decisions, guideline review, long-term immune-safety follow-up, and any official India authorization or access action.",
    verification: "Verified from Merck's 26 October 2026 numerical disclosure and cross-checked against ClinicalTrials.gov NCT05173987. Grade 3 or higher treatment-related adverse events occurred in 18.1% versus 50.7%; grade 3 or higher immune-mediated events or infusion reactions occurred in 7.4% versus 3.5%. Represented as investigational first-line evidence, not an approval.",
    source: "https://www.merck.com/news/keytruda-pembrolizumab-as-monotherapy-reduced-the-risk-of-disease-progression-or-death-by-43-for-certain-patients-with-advanced-or-recurrent-endometrial-cancer-with-mismatch-repair-deficient/",
    secondarySource: "https://clinicaltrials.gov/study/NCT05173987"
  },
  {
    id: "trofuse005-sac-tmt-endometrial-2026",
    title: "TroFuse-005 sacituzumab tirumotecan after platinum and immunotherapy",
    short: "TroFuse-005 OS/PFS-positive Phase III",
    category: "Investigational antibody-drug conjugate / regulatory review",
    status: "conference",
    statusLabel: "OS- and PFS-positive randomized Phase III; FDA priority review accepted, not approved",
    geography: "Global multicenter trial; ESMO Congress 2026 presentation in Madrid; US BLA under priority review",
    date: "26 October 2026",
    cancer: "Advanced or recurrent endometrial cancer after platinum-based chemotherapy and anti-PD-1 or PD-L1 immunotherapy",
    issue: "Sacituzumab tirumotecan improved overall survival, progression-free survival, response, and response duration versus physician-choice chemotherapy in previously treated endometrial cancer, with more grade 3 or higher treatment-related toxicity. FDA accepted a BLA for priority review with a 15 June 2027 target date; the drug is not approved for this use.",
    organization: "Merck; Kelun-Biotech; ENGOT; GOG Foundation; TroFuse-005 investigators",
    population: "776 patients with advanced or recurrent endometrial cancer previously treated with platinum-containing chemotherapy and a PD-1 or PD-L1 inhibitor, given separately or in combination.",
    comparator: "Sacituzumab tirumotecan 4 mg/kg on day 1 every two weeks versus physician choice of doxorubicin or paclitaxel.",
    endpoint: "Dual primary endpoints were overall survival and BICR-assessed progression-free survival; objective response was a key secondary endpoint.",
    effect: "Median OS was 19.0 versus 12.1 months, HR 0.68 (95% CI 0.55-0.84; p<0.0001). Median PFS was 7.2 versus 3.9 months, HR 0.59 (95% CI 0.50-0.70; p<0.0001). ORR was 35.1% versus 17.3%, difference 17.8 percentage points (95% CI 11.6-23.9; p<0.00001), and median response duration was 11.1 versus 6.9 months.",
    whyMatters: "This is the first global randomized Phase III evidence in this setting to show both an overall-survival and progression-free-survival improvement for a TROP2-directed ADC, addressing a population with limited post-platinum, post-immunotherapy options.",
    whoAffected: "Patients with previously treated advanced or recurrent endometrial cancer; gynecologic oncologists; infusion services; supportive-care teams; regulators; guideline panels; payers; and health systems.",
    decisionImpact: "Supports FDA and global regulator review and future sequencing decisions, while the higher hematologic and stomatitis burden requires mitigation planning. It does not authorize routine use before approval or establish benefit in earlier treatment lines.",
    evidenceStrength: "High for comparative efficacy because this was a 776-patient global randomized Phase III trial with statistically significant OS, independently reviewed PFS, response, and detailed safety results at a prespecified interim analysis, with simultaneous peer-reviewed publication.",
    limitations: "Open-label design; interim median follow-up of 14.0 months; physician-choice control limited to doxorubicin or paclitaxel; longer safety, quality-of-life, subgroup, and sequencing analyses are needed. FDA application acceptance is not approval and the target date can change.",
    indiaImpact: "No CDSCO authorization, India filing, official launch date, India price, reimbursement decision, procurement action, India subgroup result, or access program was verified for sacituzumab tirumotecan.",
    cost: "Not applicable as an unapproved investigational product in this setting. No official commercial or India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "FDA action by the 15 June 2027 target date, other regulatory submissions and decisions, mature survival and quality-of-life reporting, guideline review, and any official India filing or access action.",
    verification: "Verified from Merck's 26 October 2026 numerical and regulatory disclosure and cross-checked against ClinicalTrials.gov NCT06132958. Grade 3 or higher treatment-related events occurred in 54.4% versus 41.4%, led by anemia, neutropenia, and stomatitis; discontinuation was 3.1% versus 4.9%, and treatment-related deaths were 0.8% in each arm.",
    source: "https://www.merck.com/news/sacituzumab-tirumotecan-sac-tmt-reduced-the-risk-of-death-by-32-and-the-risk-of-disease-progression-or-death-by-41-compared-to-chemotherapy-in-certain-patients-with-advanced-or-recurrent-endometrial/",
    secondarySource: "https://clinicaltrials.gov/study/NCT06132958"
  },
  {
    id: "pe-pe-pembrolizumab-mdt-oligometastatic-rcc-2026",
    title: "PE-PE perioperative pembrolizumab with metastasis-directed therapy",
    short: "PE-PE randomized Phase II",
    category: "Investigational perioperative immunotherapy / local therapy",
    status: "conference",
    statusLabel: "Positive small randomized Phase II; relapse-free survival endpoint",
    geography: "Multicenter trial; ESMO Congress 2026 presentation in Madrid",
    date: "26 October 2026",
    cancer: "Oligometastatic clear-cell renal cell carcinoma eligible for definitive metastasis-directed therapy",
    issue: "Adding one year of perioperative pembrolizumab to surgery or stereotactic ablative radiotherapy prolonged relapse-free survival versus metastasis-directed therapy alone in a small randomized Phase II trial. The result is hypothesis-strengthening, not definitive survival or regulatory evidence.",
    organization: "Fondazione Policlinico Universitario Agostino Gemelli IRCCS; PE-PE investigators",
    population: "85 patients after prior nephrectomy with up to three clear-cell RCC metastases arising within five years of nephrectomy or prior metastasectomy; 56 received pembrolizumab plus metastasis-directed therapy and 29 received local therapy alone.",
    comparator: "Pembrolizumab 400 mg every six weeks for nine cycles, starting before surgery or SABR to all metastatic sites, versus surgery or SABR alone.",
    endpoint: "Relapse-free survival was primary; distant relapse-free survival, local relapse, overall survival, and safety were secondary outcomes.",
    effect: "At 17.5 months median follow-up, median relapse-free survival was 25.4 versus 11.0 months, HR 0.47 (95% CI 0.24-0.92; p=0.024), with 35 total RFS events and two deaths, one in each arm.",
    whyMatters: "Metastasis-directed therapy is frequently used in selected oligometastatic RCC despite limited randomized evidence on whether perioperative systemic treatment adds value. This trial provides an early randomized signal that combined local and systemic treatment may delay relapse.",
    whoAffected: "Selected patients with low-volume oligometastatic clear-cell RCC after nephrectomy; genitourinary oncologists; urologic surgeons; radiation oncologists; multidisciplinary tumor boards; and trial designers.",
    decisionImpact: "Supports confirmatory research and informed multidisciplinary discussion, not automatic perioperative pembrolizumab use for all oligometastatic RCC. Overall survival, patient selection, timing, and added toxicity remain unresolved.",
    evidenceStrength: "Moderate-to-low for practice change: randomized and endpoint-positive, but Phase II, open label, only 85 patients with a 2:1 allocation, short follow-up, few deaths, and conference-only reporting.",
    limitations: "Small sample; 17.5-month follow-up; only two deaths; heterogeneous local therapy; selected patients with no more than three metastases and a limited interval from nephrectomy; no mature OS, quality-of-life, cost, or broad external-validity result; no Phase III confirmation.",
    indiaImpact: "No CDSCO authorization for this perioperative strategy, India-specific trial result, local pathway, reimbursement decision, procurement action, or regimen cost was verified. SABR and surgery capacity may materially affect feasibility.",
    cost: "Not reported. No official India regimen price, reimbursement decision, procurement figure, or cost-effectiveness result was identified.",
    nextMilestone: "Peer-reviewed full publication, longer RFS and OS follow-up, larger confirmatory randomized evidence, subgroup and quality-of-life analyses, guideline review, and any official India-specific evidence or access action.",
    verification: "Verified from the official ESMO LBA88 abstract and cross-checked against ClinicalTrials.gov NCT05578664 and independent same-day reporting. Any adverse event occurred in 80% versus 21%; grade 3 events in 7% versus 3%; two patients had grade 3 pembrolizumab-related toxicity, with no grade 4 or 5 events.",
    source: "https://s3.eu-central-1.amazonaws.com/m-anage.com.storage.esmo/static/esmo2026_abstracts/LBA88.html.pdf",
    secondarySource: "https://clinicaltrials.gov/study/NCT05578664"
  },
  {
    id: "krascendo1-divarasib-kras-g12c-nsclc-2026",
    title: "KRASCENDO 1 divarasib versus approved KRAS G12C inhibitors",
    short: "KRASCENDO 1 head-to-head Phase III",
    category: "Investigational targeted therapy / KRAS G12C",
    status: "conference",
    statusLabel: "Positive randomized Phase III with simultaneous publication; divarasib remains investigational",
    geography: "151 centers in 26 countries; ESMO Congress 2026 presentation in Madrid",
    date: "25 October 2026",
    cancer: "Previously treated KRAS G12C-mutated advanced or metastatic non-small-cell lung cancer",
    issue: "Divarasib improved progression-free and overall survival in the first global Phase III head-to-head comparison against the approved first-generation KRAS G12C inhibitors sotorasib or adagrasib. The result is decision-changing evidence for regulatory review, but divarasib is not yet approved.",
    organization: "Roche and Genentech; KRASCENDO 1 investigators",
    population: "338 adults with previously treated KRAS G12C-mutated advanced or metastatic NSCLC; 167 received divarasib and 171 received investigator-selected sotorasib or adagrasib.",
    comparator: "Divarasib once daily versus approved sotorasib once daily or adagrasib twice daily.",
    endpoint: "BICR-assessed progression-free survival was primary; overall survival, response, duration of response, and safety were secondary endpoints.",
    effect: "Median PFS was 9.8 versus 5.7 months, HR 0.58 (95% CI 0.44-0.76; p<0.0001), and 12-month PFS was 44% versus 24%. Median OS was 17.7 versus 12.0 months, HR 0.56 (95% CI 0.41-0.78; p=0.0005). ORR was 58.4% versus 32.3%, with median response duration 11.9 versus 6.9 months.",
    whyMatters: "This is a direct randomized comparison with the drugs currently used in the same molecular setting, avoiding the uncertainty of an indirect cross-trial comparison and supporting a potential new later-line option.",
    whoAffected: "Patients with previously treated KRAS G12C-mutated NSCLC; thoracic oncologists; molecular laboratories; regulators; guideline panels; payers; and health systems.",
    decisionImpact: "Supports regulatory and guideline assessment of divarasib after prior therapy, but does not authorize routine substitution before approval or establish benefit in untreated disease or unselected KRAS-mutated tumors.",
    evidenceStrength: "High for comparative efficacy because this was a 338-patient randomized Phase III trial with blinded independent central review, statistically significant PFS and OS, and simultaneous peer-reviewed publication.",
    limitations: "Open-label design; median follow-up approximately 14 months; relatively few control patients received adagrasib; untreated brain metastases were excluded; longer safety and survival follow-up, quality-of-life data, and regulator review remain needed.",
    indiaImpact: "No CDSCO authorization, official India launch, reimbursement decision, procurement action, India subgroup result, or India price was verified for divarasib. Availability of comparator KRAS inhibitors does not establish access to this investigational agent.",
    cost: "Not applicable as an unapproved investigational product. No official commercial price, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "Regulatory submissions and decisions, mature survival and patient-reported outcomes, guideline review, brain-metastasis evidence, and any official India filing or access action.",
    verification: "Verified from Roche's 25 October 2026 numerical disclosure and independent institutional reporting, and cross-checked against ClinicalTrials.gov NCT06497556. Treatment-related discontinuation was 4.8% versus 11.7% and serious treatment-related events were 7.8% versus 15.2% despite longer divarasib exposure.",
    source: "https://www.roche.com/investors/updates/inv-update-2026-10-25",
    secondarySource: "https://clinicaltrials.gov/study/NCT06497556"
  },
  {
    id: "saffron-osimertinib-savolitinib-met-nsclc-2026",
    title: "SAFFRON osimertinib plus savolitinib after MET-driven resistance",
    short: "SAFFRON PFS/OS-positive Phase III",
    category: "Investigational biomarker-selected therapy / EGFR and MET",
    status: "conference",
    statusLabel: "Positive randomized Phase III; EU and Japan filings accepted for review; no approval",
    geography: "Global multicenter trial; regulatory reviews in the European Union and Japan; US NDA submitted",
    date: "25 October 2026",
    cancer: "EGFR-mutated, MET-overexpressed or amplified advanced NSCLC after progression on first- or second-line osimertinib",
    issue: "Continuing osimertinib and adding the MET inhibitor savolitinib improved PFS and OS versus platinum-pemetrexed in biomarker-selected disease after osimertinib resistance. AstraZeneca's applications were accepted for review in the European Union and Japan on 2 November 2026 after a US NDA submission in September; none of these filings is an approval.",
    organization: "AstraZeneca; HUTCHMED; SAFFRON investigators",
    population: "338 patients in the reported full analysis set: 171 assigned to osimertinib plus savolitinib and 167 to platinum-pemetrexed, with high MET overexpression or amplification after progression on osimertinib.",
    comparator: "Osimertinib plus savolitinib versus platinum-pemetrexed chemotherapy.",
    endpoint: "BICR-assessed progression-free survival was primary; overall survival, landmark survival, response, and safety were secondary outcomes.",
    effect: "Median PFS was 7.6 versus 5.4 months, HR 0.55 (95% CI 0.42-0.72; p<0.001), with 12-month PFS 36% versus 10%. Median OS was 17.8 versus 12.9 months, HR 0.68 (95% CI 0.50-0.91; p=0.010), with 12-month OS 70% versus 53%.",
    whyMatters: "MET activation is a common actionable mechanism of acquired resistance to osimertinib. The randomized survival result supports biomarker-directed treatment rather than default chemotherapy for a defined subgroup.",
    whoAffected: "Patients with EGFR-mutated NSCLC progressing on osimertinib; thoracic oncologists; MET-testing laboratories; regulators; guideline panels; payers; and health systems.",
    decisionImpact: "Supports formal review of the exact biomarker definition and regimen. It does not justify use without validated MET testing or extrapolation to other resistance mechanisms, earlier settings, or regions where the indication is not authorized.",
    evidenceStrength: "High for comparative efficacy because this was a randomized Phase III trial with blinded independent review and statistically significant PFS and OS, supported by simultaneous peer-reviewed publication.",
    limitations: "Open-label design; biomarker thresholds and testing implementation may limit generalizability; longer safety, quality-of-life, resistance, and subgroup data are needed. China authorization based on SACHI and temporary Swiss authorization based on SAVANNAH are related but not identical evidence packages.",
    indiaImpact: "No CDSCO authorization for this exact post-osimertinib MET-selected combination, official India launch, reimbursement decision, procurement action, India subgroup, validated local testing pathway, or regimen price was verified.",
    cost: "Not reported. No official India regimen price, net price, reimbursement decision, procurement figure, or cost-effectiveness result was identified.",
    nextMilestone: "US FDA filing acceptance and any review target, EMA CHMP and European Commission action, Japan MHLW action, label and companion-diagnostic details, guideline review, standardized MET testing, and any official India action.",
    verification: "Verified from AstraZeneca's 25 October 2026 numerical disclosure and trial page, and cross-checked against NCT05261399. Grade 3 or higher all-cause treatment-emergent events occurred in 64% versus 63%, with median exposure 8.5 versus 3.5 months.",
    source: "https://www.astrazeneca.com/media-centre/press-releases/2026/tagrisso-plus-orpathys-reduced-progression-or-death-risk-by-45-and-death-risk-by-32-in-met-driven-egfrm-nsclc-after-progression-on-tagrisso.html",
    secondarySource: "https://clinicaltrials.gov/study/NCT05261399"
  },
  {
    id: "clarity-gastric01-sonesitatug-vedotin-2026",
    title: "CLARITY-Gastric01 sonesitatug vedotin in CLDN18.2-positive cancer",
    short: "CLARITY-Gastric01 OS-positive, PFS-missed",
    category: "Mixed Phase III evidence / antibody-drug conjugate",
    status: "conference",
    statusLabel: "Randomized Phase III: OS benefit with a missed dual-primary BICR PFS endpoint",
    geography: "175 centers across 19 countries; ESMO Congress 2026 presentation in Madrid",
    date: "25 October 2026",
    cancer: "Second- or later-line CLDN18.2-positive advanced gastric, gastroesophageal-junction, or esophageal adenocarcinoma",
    issue: "Sonesitatug vedotin improved overall survival versus investigator-choice therapy, including in the primary third-line-or-later population, while the dual-primary BICR PFS endpoint in the broader second-line-or-later population narrowly missed its prespecified statistical threshold.",
    organization: "AstraZeneca; CLARITY-Gastric01 investigators",
    population: "532 patients in the second-line-or-later intent-to-treat analysis, including 355 in the prespecified third-line-or-later primary population; tumors expressed CLDN18.2 on at least 25% of cells at any intensity.",
    comparator: "Sonesitatug vedotin versus investigator choice of regionally accepted chemotherapy or targeted therapy.",
    endpoint: "Dual primary endpoints included OS in the third-line-or-later population and BICR PFS in the second-line-or-later population; OS in the broader population and investigator PFS were also assessed.",
    effect: "In second line or later, median OS was 10.6 versus 6.4 months, HR 0.58 (95% CI 0.47-0.73; p<0.000004). In third line or later, median OS was 10.0 versus 5.0 months, HR 0.47 (95% CI 0.36-0.62; p<0.000001). BICR PFS was 4.2 versus 3.8 months, HR 0.77 (95% CI 0.62-0.96; p=0.053193), missing the prespecified threshold.",
    whyMatters: "The survival gain is material in a heavily pretreated population and supports a new biomarker-selected ADC pathway, while the PFS miss requires transparent representation of the mixed dual-primary result.",
    whoAffected: "Patients with previously treated CLDN18.2-positive gastroesophageal cancers; gastrointestinal oncologists; pathology laboratories; regulators; guideline panels; and payers.",
    decisionImpact: "Supports regulatory review and validated CLDN18.2 testing, not routine use before approval. The exploratory investigator-assessed PFS result should not replace the missed independent-review endpoint.",
    evidenceStrength: "High for the randomized OS estimates because this was a large global Phase III trial with a prespecified primary population. Overall interpretation is mixed because one dual-primary endpoint did not cross its statistical boundary.",
    limitations: "Open-label and sponsor-blinded design; heterogeneous investigator-choice control; no crossover; biomarker threshold and assay implementation matter; BICR PFS miss; mature quality-of-life, subgroup, and long-term safety data remain needed.",
    indiaImpact: "No CDSCO authorization, official India launch, reimbursement decision, procurement action, India subgroup, validated India companion-diagnostic pathway, or regimen price was verified.",
    cost: "Not applicable as an unapproved investigational ADC. No official commercial or India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "Regulatory submissions and decisions, companion-diagnostic review, complete peer-reviewed report, quality-of-life and mature safety analyses, guideline review, and any official India action.",
    verification: "Verified from AstraZeneca's 25 October 2026 full numerical disclosure and cross-checked against ClinicalTrials.gov NCT06346392. Grade 3 or higher treatment-related events occurred in 36.4% versus 44.8%; no new safety signal was reported.",
    source: "https://www.astrazeneca.com/media-centre/press-releases/2026/sonesitatug-vedotin-reduced-the-risk-of-death-by-42-pct-in-2nd-and-later-line-cldn182-positive-advanced-gastricgej-cancers-in-clarity-gastric01.html",
    secondarySource: "https://clinicaltrials.gov/study/NCT06346392"
  },
  {
    id: "optitrop-lung06-sac-tmt-pembrolizumab-2026",
    title: "OptiTROP-Lung06 sacituzumab tirumotecan plus pembrolizumab",
    short: "OptiTROP-Lung06 PFS-positive Phase III",
    category: "Investigational first-line therapy / antibody-drug conjugate",
    status: "conference",
    statusLabel: "Positive randomized Phase III with simultaneous publication; China study",
    geography: "Randomized multicenter trial in China; ESMO Congress 2026 presentation in Madrid",
    date: "25 October 2026",
    cancer: "First-line PD-L1 TPS below 1%, EGFR/ALK-negative advanced nonsquamous NSCLC",
    issue: "Sacituzumab tirumotecan plus pembrolizumab substantially prolonged PFS versus platinum-doublet chemotherapy plus pembrolizumab in PD-L1-negative nonsquamous NSCLC. Interim OS favored the ADC combination, but generalizability beyond the China study and mature survival require confirmation.",
    organization: "Sichuan Kelun-Biotech; Merck; OptiTROP-Lung06 investigators",
    population: "Patients with untreated locally advanced or metastatic nonsquamous NSCLC, PD-L1 TPS below 1%, and no EGFR or ALK driver alteration. The publicly reviewed sponsor summary did not report the analyzed sample size.",
    comparator: "Sacituzumab tirumotecan plus pembrolizumab versus platinum-doublet chemotherapy plus pembrolizumab.",
    endpoint: "BICR-assessed progression-free survival was primary; response, duration of response, interim overall survival, and safety were reported.",
    effect: "Median PFS was 15.0 versus 5.7 months, HR 0.49 (95% CI 0.36-0.65; p<0.0001). ORR was 50.2% versus 47.3%, median response duration was 13.6 versus 6.8 months, HR 0.47 (95% CI 0.29-0.77), and interim OS favored the combination, HR 0.58 (95% CI 0.38-0.88), with medians not reached.",
    whyMatters: "PD-L1-negative advanced NSCLC generally requires chemoimmunotherapy. Replacing cytotoxic doublet chemotherapy with a TROP2 ADC while extending PFS could change first-line treatment if survival, safety, and external validity are confirmed.",
    whoAffected: "Patients with PD-L1-negative driver-negative nonsquamous NSCLC; thoracic oncologists; pathology laboratories; regulators; payers; and infusion services.",
    decisionImpact: "Supports regulatory and guideline evaluation, not routine use outside an authorized indication. The interim OS result and China-only evidence should not be treated as mature global confirmation.",
    evidenceStrength: "High for randomized PFS within the study population because this was a Phase III trial with blinded independent central review and simultaneous peer-reviewed publication; certainty is lower for mature OS and cross-region generalizability.",
    limitations: "China-only population; analyzed sample size was not reported in the reviewed public sponsor summary; interim OS; no verified quality-of-life, detailed subgroup, India, or cost-effectiveness result; and external validation remains needed.",
    indiaImpact: "No CDSCO authorization for sacituzumab tirumotecan or this combination, official India launch, reimbursement decision, procurement action, India subgroup, or regimen price was verified.",
    cost: "Not applicable as an unapproved investigational regimen. No official commercial or India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "Mature OS, full peer-reviewed numerical safety and sample-size reporting, regulator decisions, multinational confirmation, guideline review, and any official India action.",
    verification: "Verified from Kelun-Biotech's 25 October 2026 ESMO disclosure and cross-checked against ClinicalTrials.gov NCT06711900. Grade 3 or higher treatment-emergent events and discontinuations were lower with the ADC combination; no new safety signal was identified and ILD/pneumonitis incidence was similar, but exact rates were not reported in the reviewed public summary.",
    source: "https://en.prnasia.com/releases/apac/the-results-of-phase-iii-optitrop-lung06-study-of-sacituzumab-tirumotecan-sac-tmt-presented-as-an-esmo-oral-presentation-and-simultaneously-published-in-the-new-england-journal-of-medicine-553119.shtml",
    secondarySource: "https://clinicaltrials.gov/study/NCT06711900"
  },
  {
    id: "irocas-adjuvant-mfolfirinox-colon-2026",
    title: "IROCAS adjuvant mFOLFIRINOX intensification in high-risk colon cancer",
    short: "IROCAS negative Phase III",
    category: "Negative randomized evidence / adjuvant chemotherapy",
    status: "negative",
    statusLabel: "Negative randomized Phase III; standard mFOLFOX6 remains supported",
    geography: "French multicenter trial; ESMO Congress 2026 presentation in Madrid",
    date: "25 October 2026",
    cancer: "R0-resected high-risk stage III colon cancer with T4 and/or N2 disease",
    issue: "Adding irinotecan to adjuvant mFOLFOX6 did not improve disease-free survival in biomarker-unselected high-risk stage III colon cancer and increased severe diarrhea and fatigue. More chemotherapy should not be assumed to improve cure probability.",
    organization: "UNICANCER; PRODIGE cooperative groups; IROCAS investigators",
    population: "795 patients after R0 resection of T4 and/or N2 stage III colon cancer; 398 were assigned to mFOLFIRINOX and 397 to mFOLFOX6.",
    comparator: "Adjuvant modified FOLFIRINOX versus standard modified FOLFOX6.",
    endpoint: "Three-year disease-free survival was primary; overall survival and safety were secondary outcomes.",
    effect: "Three-year DFS was 65.6% versus 66.3%, HR 1.07 (95% CI 0.84-1.36; p=0.61), showing no benefit. Three-year OS was 91.2% versus 86.7%, HR 0.85 (p=0.37), but survival was immature and not statistically different.",
    whyMatters: "The result closes off a plausible intensification strategy in a common curative setting and prevents additional toxicity without proven disease-control benefit.",
    whoAffected: "Patients with resected T4 or N2 stage III colon cancer; gastrointestinal oncologists; multidisciplinary teams; guideline panels; and payers.",
    decisionImpact: "Does not support routine substitution of mFOLFIRINOX for mFOLFOX6 in biomarker-unselected high-risk stage III colon cancer. Future intensification should use molecular selection or different treatment timing within trials.",
    evidenceStrength: "High for the negative DFS conclusion because this was a 795-patient randomized Phase III trial with a prespecified disease-free-survival endpoint.",
    limitations: "Conference disclosure; overall survival is immature; molecularly defined subgroups and interaction testing were not available in the reviewed report; severe diarrhea and fatigue were more frequent with intensification despite similar overall grade 3 or higher event rates.",
    indiaImpact: "Both chemotherapy backbones use medicines that may be available in India, but no India subgroup, local guideline action, official regimen price, reimbursement decision, procurement action, or India-specific outcome analysis was verified.",
    cost: "Not reported. Adding irinotecan increases treatment complexity and supportive-care burden, but no official India regimen cost, procurement figure, reimbursement decision, or cost-effectiveness analysis was identified.",
    nextMilestone: "Peer-reviewed full publication, mature OS, molecular subgroup and circulating-DNA analyses, guideline review, and any India-specific implementation guidance.",
    verification: "Verified from ESMO's 25 October 2026 official congress report and cross-checked against ClinicalTrials.gov NCT02967289. Grade 3 or higher events were similar overall, while severe diarrhea and fatigue were more frequent with mFOLFIRINOX.",
    source: "https://www.esmo.org/insights-by-esmo/all-news/too-much-too-late-in-high-risk-stage-iii-colon-cancer",
    secondarySource: "https://clinicaltrials.gov/study/NCT02967289"
  },
  {
    id: "litespark012-first-line-rcc-triplets-2026",
    title: "LITESPARK-012 first-line triplet intensification in clear-cell RCC",
    short: "LITESPARK-012 negative Phase III",
    category: "Negative randomized evidence / first-line immunotherapy triplets",
    status: "negative",
    statusLabel: "Negative three-arm randomized Phase III; no PFS or OS improvement",
    geography: "Global multicenter trial; ESMO Congress 2026 presentation in Madrid",
    date: "25 October 2026",
    cancer: "Previously untreated advanced clear-cell renal-cell carcinoma",
    issue: "Adding belzutifan or quavonlimab to pembrolizumab-lenvatinib did not improve PFS or OS and increased treatment discontinuation. The result supports reserving belzutifan for later-line approved use rather than first-line triplet intensification.",
    organization: "Merck; LITESPARK-012 investigators",
    population: "1,688 adults with untreated advanced clear-cell RCC: 560 received pembrolizumab-lenvatinib-belzutifan, 562 received quavonlimab/pembrolizumab-lenvatinib, and 566 received pembrolizumab-lenvatinib control.",
    comparator: "Two investigational triplets versus pembrolizumab plus lenvatinib.",
    endpoint: "BICR-assessed PFS and OS were dual primary endpoints; response, duration of response, safety, and discontinuation were secondary outcomes.",
    effect: "Median PFS was 20.8 months with the belzutifan triplet versus 23.7 months with control, HR 1.08 (95% CI 0.93-1.26; p=0.84). Neither investigational arm improved PFS or OS. ORR was 69.1%, 69.0%, and 76.3% across the belzutifan, quavonlimab, and control arms.",
    whyMatters: "The large trial shows that adding a third active agent to an established first-line doublet can increase burden without improving outcomes, preserving treatment sequencing rather than simultaneous intensification.",
    whoAffected: "Patients with untreated advanced clear-cell RCC; genitourinary oncologists; regulators; guideline panels; payers; and health systems considering multi-agent intensification.",
    decisionImpact: "Does not support either first-line triplet. Belzutifan's established later-line role should not be extrapolated into this setting, and pembrolizumab-lenvatinib remains the relevant control option from this trial.",
    evidenceStrength: "High for the negative first-line conclusion because this was a 1,688-patient global randomized Phase III trial with blinded central review and dual PFS/OS endpoints.",
    limitations: "Conference disclosure; full peer-reviewed subgroup, exposure, quality-of-life, and treatment-sequencing analyses remain needed. The result applies to the tested triplets and does not negate belzutifan efficacy in approved later-line settings.",
    indiaImpact: "No CDSCO authorization for either first-line triplet, official India launch, reimbursement decision, procurement action, India subgroup, or regimen price was verified. Component availability in other indications does not establish approval or affordability for these triplets.",
    cost: "Not reported. Both triplets add a branded agent to pembrolizumab-lenvatinib; no official India course price, reimbursement decision, procurement figure, or cost-effectiveness result was identified.",
    nextMilestone: "Peer-reviewed full publication, mature subgroup and quality-of-life analyses, guideline confirmation against first-line triplets, sequencing research, and any official India action.",
    verification: "Verified from ESMO's 25 October 2026 official report and cross-checked against ClinicalTrials.gov NCT04736706. Grade 3 or higher all-cause adverse events occurred in 87.2%, 88.7%, and 84.8%; adverse-event discontinuation occurred in 51.6%, 51.4%, and 36.2% across the belzutifan, quavonlimab, and control arms.",
    source: "https://www.esmo.org/insights-by-esmo/all-news/advanced-renal-cancer-data-support-the-use-of-belzutifan-in-later-lines-but-not-first-line",
    secondarySource: "https://clinicaltrials.gov/study/NCT04736706"
  },
  {
    id: "dellphi305-tarlatamab-durvalumab-sclc-2026",
    title: "DeLLphi-305 first-line maintenance tarlatamab plus durvalumab",
    short: "DeLLphi-305 OS-positive Phase III",
    category: "Investigational therapy / T-cell engager",
    status: "conference",
    statusLabel: "Positive randomized Phase III with simultaneous publication; investigational first-line use",
    geography: "Global multicenter trial; ESMO Congress 2026 presentation in Madrid",
    date: "24 October 2026",
    cancer: "Extensive-stage small-cell lung cancer without progression after durvalumab-platinum-etoposide induction",
    issue: "Adding the DLL3-directed T-cell engager tarlatamab to durvalumab maintenance produced a large overall-survival benefit versus durvalumab alone after first-line chemoimmunotherapy. The regimen could change the ES-SCLC maintenance pathway, but this first-line use is not yet approved and requires infusion monitoring and toxicity-management capacity.",
    organization: "Amgen; AstraZeneca; DeLLphi-305 investigators",
    population: "563 patients who completed first-line durvalumab plus platinum-etoposide without progression, including patients with treated or untreated asymptomatic brain metastases; 282 were assigned to tarlatamab plus durvalumab and 281 to durvalumab alone.",
    comparator: "Tarlatamab plus durvalumab maintenance versus durvalumab maintenance alone until progression or unacceptable toxicity.",
    endpoint: "Overall survival was the primary endpoint; progression-free survival, response, duration of response, safety, and patient-reported outcomes were secondary endpoints.",
    effect: "Median OS was 21.1 versus 12.7 months, HR 0.42 (95% CI 0.32-0.54; p<0.001), with 12-month OS 79% versus 53%. Median PFS was 7.4 versus 1.9 months, HR 0.34 (95% CI 0.28-0.42; p<0.001). Confirmed ORR was 26.4% versus 4.1% and median response duration was 12.7 versus 5.6 months.",
    whyMatters: "A randomized survival gain of this magnitude in ES-SCLC is directly decision-relevant and supports moving DLL3-directed therapy earlier than relapse. It also creates new operational demands because tarlatamab dosing requires monitored infusions and management of T-cell-engager toxicities.",
    whoAffected: "Patients with ES-SCLC who do not progress during first-line durvalumab-based induction; thoracic oncologists; infusion and acute-care teams; regulators; guideline panels; payers; and health systems.",
    decisionImpact: "Supports regulator and guideline evaluation of tarlatamab plus durvalumab as first-line maintenance, but does not authorize off-label substitution before approval. Selection is limited to patients who completed the specified durvalumab-based induction without progression.",
    evidenceStrength: "High for comparative efficacy because this was a 563-patient randomized Phase III trial with overall survival as the primary endpoint and consistent PFS and response results. Follow-up remains approximately 16 months and the study was open label.",
    limitations: "Planned interim analysis; open-label design; selected post-induction population; longer survival, quality-of-life, neurotoxicity, cytokine-release-syndrome, and real-world monitoring data remain needed. Sponsor descriptions of a new standard remain claims pending independent guideline and regulatory review.",
    indiaImpact: "Tarlatamab and durvalumab may be available in India for other settings through different pathways, but no CDSCO authorization for this first-line maintenance combination, official India launch, reimbursement decision, procurement action, local subgroup, or regimen price was verified.",
    cost: "Not reported for this maintenance regimen. No official India price, net price, reimbursement decision, procurement figure, or cost-effectiveness result was identified.",
    nextMilestone: "Regulatory submissions and decisions, peer-reviewed full report, mature survival and patient-reported outcomes, detailed toxicity and monitoring analyses, guideline review, and any official India action.",
    verification: "Verified from matched 24 October 2026 Amgen and AstraZeneca releases and cross-checked against ClinicalTrials.gov NCT06211036. Grade 3-4 treatment-related adverse events occurred in 20.9% versus 10.8%; no treatment-related fatalities were reported.",
    source: "https://www.amgen.com/newsroom/press-releases/2026/10/imdelltra-in-combination-with-imfinzi-reduced-risk-of-death-by-an-unprecedented-58-in-firstline-extensive-stage-small-cell-lung-cancer",
    secondarySource: "https://clinicaltrials.gov/study/NCT06211036"
  },
  {
    id: "volga-durvalumab-enfortumab-mibc-2026",
    title: "FDA-approved VOLGA perioperative durvalumab plus neoadjuvant enfortumab vedotin",
    short: "FDA-approved VOLGA perioperative regimen",
    category: "FDA-approved perioperative therapy / antibody-drug conjugate",
    status: "approved",
    statusLabel: "FDA approved 13 November 2026",
    geography: "United States approval; global multicenter Phase III trial",
    date: "13 November 2026",
    cancer: "Muscle-invasive bladder cancer in patients ineligible for or declining cisplatin-based chemotherapy",
    issue: "FDA approved durvalumab with three neoadjuvant cycles of enfortumab vedotin before radical cystectomy, followed by adjuvant durvalumab monotherapy, for adults with muscle-invasive bladder cancer who are ineligible for or refused cisplatin-based chemotherapy. VOLGA showed significant event-free and overall-survival improvements versus radical cystectomy with or without approved adjuvant treatment.",
    organization: "AstraZeneca; Astellas; Pfizer; VOLGA investigators",
    population: "462 reported participants in the primary comparison: 233 assigned to perioperative durvalumab plus neoadjuvant enfortumab vedotin and 229 to radical cystectomy with or without approved adjuvant therapy.",
    comparator: "Perioperative durvalumab plus three cycles of neoadjuvant enfortumab vedotin followed by cystectomy versus upfront radical cystectomy with or without approved adjuvant treatment.",
    endpoint: "Event-free survival was the primary endpoint; overall survival was a key secondary endpoint, with quality of life and safety also assessed.",
    effect: "Median EFS was not reached versus 12.1 months, HR 0.51 (95% CI 0.38-0.67; p<0.0001); 24-month EFS was 64% versus 45%. Median OS was not reached in either arm, HR 0.58 (95% CI 0.40-0.83; p=0.0027); 24-month OS was 78% versus 69%.",
    whyMatters: "The trial provides randomized survival evidence for a perioperative non-cisplatin option in a population with major unmet need and could alter treatment before bladder removal if regulators and guidelines adopt it.",
    whoAffected: "Patients with resectable MIBC who cannot receive or decline cisplatin; urologic oncologists; surgeons; medical oncologists; multidisciplinary bladder-cancer teams; regulators; payers; and health systems.",
    decisionImpact: "Creates an FDA-approved perioperative non-cisplatin option before and after radical cystectomy for the exact indicated population. It does not authorize other durvalumab/enfortumab schedules or replace multidisciplinary assessment of cystectomy timing, perioperative fitness, immune toxicity, neuropathy, rash, and access.",
    evidenceStrength: "High for comparative EFS and OS because this was a randomized Phase III trial with statistically significant primary and key secondary endpoints and simultaneous journal publication.",
    limitations: "Planned interim analysis with approximately 23 months median follow-up; open-label surgical pathway; comparator permitted heterogeneous approved adjuvant treatment; mature long-term survival, bladder-function, and full patient-reported outcomes remain needed. The separate tremelimumab arm should not be conflated with this comparison.",
    indiaImpact: "No CDSCO authorization for this exact perioperative regimen, official India launch, reimbursement decision, procurement action, India subgroup, or regimen price was verified. FDA approval and availability of component medicines in other indications do not establish approval or affordability in India.",
    cost: "Not reported. The regimen adds branded durvalumab and enfortumab vedotin around major surgery; no official India course price, payer decision, procurement figure, or cost-effectiveness analysis was identified.",
    nextMilestone: "Mature survival and patient-reported outcomes, guideline implementation, detailed surgical and toxicity analyses, decisions from other Project Orbis regulators, and any official CDSCO or India access action.",
    verification: "Verified from FDA's 13 November 2026 approval notice and matched AstraZeneca approval release, and cross-checked against ClinicalTrials.gov NCT04960709. FDA reported median EFS not reached versus 12.1 months, HR 0.51 (95% CI 0.38-0.67), and OS HR 0.58 (95% CI 0.40-0.83).",
    source: "https://www.fda.gov/drugs/cancer-approvals/fda-approves-durvalumab-enfortumab-vedotin-ejfv-muscle-invasive-bladder-cancer",
    secondarySource: "https://www.astrazeneca.com/media-centre/press-releases/2026/imfinzi-ev-approve-in-us-in-bladder-cancer.html"
  },
  {
    id: "ema-chmp-aumseqa-zybrivo-nsclc-2026",
    title: "EMA CHMP positive opinions for Aumseqa and Zybrivo in NSCLC",
    short: "Two EU NSCLC recommendations; EC decisions pending",
    category: "Regulatory review / targeted therapy and immunotherapy",
    status: "regulatory",
    statusLabel: "CHMP positive opinions; not yet EU marketing authorisations",
    geography: "European Union regulatory review",
    date: "14 November 2026",
    cancer: "EGFR-mutated advanced NSCLC and first-line non-squamous NSCLC without EGFR or ALK aberrations",
    issue: "EMA's November CHMP highlights confirmed positive opinions for Aumseqa (aumolertinib) monotherapy in EGFR exon 19 deletion or L858R advanced NSCLC and EGFR T790M-positive advanced NSCLC, and for Zybrivo (sintilimab) with pemetrexed and platinum chemotherapy in first-line locally advanced or metastatic non-squamous NSCLC without EGFR or ALK genomic aberrations.",
    organization: "EMA CHMP; SFL Pharmaceuticals Deutschland; Fortvita Biologics (Ireland)",
    population: "Aumseqa: adults with advanced NSCLC harboring EGFR exon 19 deletion, L858R, or T790M mutations. Zybrivo: adults with locally advanced disease not amenable to curative surgery or chemoradiation, or metastatic non-squamous NSCLC without EGFR or ALK aberrations, regardless of PD-L1 expression.",
    comparator: "EMA states that Aumseqa improved PFS versus gefitinib in the first-line setting and that Zybrivo plus chemotherapy improved PFS versus chemotherapy in a randomized double-blind study; numerical effect sizes were not included in the CHMP highlights.",
    endpoint: "CHMP benefit-risk recommendations based principally on progression-free survival, with objective response and duration of response also supporting Aumseqa's T790M indication.",
    effect: "Positive CHMP opinions only. European Commission decisions, final EU product information, commercial availability, official pricing, and reimbursement are pending and were not inferred.",
    whyMatters: "If authorized by the European Commission, the opinions would add another EGFR inhibitor and a first-line PD-1 plus chemotherapy option to the EU NSCLC treatment landscape, affecting biomarker testing, selection, procurement, and sequencing.",
    whoAffected: "Adults with the specified NSCLC subtypes in the EU; thoracic oncologists; molecular laboratories; infusion services; regulators; payers; and procurement teams.",
    decisionImpact: "Do not treat a CHMP recommendation as an EU approval. Current treatment should follow existing national authorisations and guidelines until European Commission decisions and final product information are issued.",
    evidenceStrength: "High for the existence and scope of the regulatory recommendations because EMA published the opinions; comparative numerical efficacy, full safety, subgroup, quality-of-life, and assessment details remain incomplete on the public highlights pages.",
    limitations: "No European Commission decision yet; the two products address different molecular populations and treatment strategies; no direct comparison is valid; numerical trial effects and full benefit-risk assessments were not reported in the meeting highlights; country-level reimbursement and uptake will follow separate processes.",
    indiaImpact: "No CDSCO authorization, official India launch date, price, reimbursement decision, procurement action, or India-specific testing pathway for either exact indication was verified. EMA recommendations do not establish India approval or availability.",
    cost: "Not reported. No official EU list price, country reimbursement decision, India price, procurement figure, or cost-effectiveness result was verified.",
    nextMilestone: "European Commission decisions and final product information, publication of full assessment reports, national reimbursement decisions, and any official CDSCO or India access action.",
    verification: "Verified from EMA's meeting highlights and individual positive-opinion pages. Aumseqa's opinion was adopted 12 November and first published 13 November; Zybrivo's opinion was adopted and first published 12 November, with the combined CHMP highlights becoming visible after the prior briefing review.",
    source: "https://www.ema.europa.eu/en/news/meeting-highlights-committee-medicinal-products-human-use-chmp-9-12-november-2026",
    secondarySource: "https://www.ema.europa.eu/en/medicines/human/EPAR/aumseqa"
  },
  {
    id: "keynote-b49-hr-positive-breast-cancer-2026",
    title: "KEYNOTE-B49 pembrolizumab plus chemotherapy after endocrine therapy",
    short: "KEYNOTE-B49 PFS-positive, OS-negative",
    category: "Mixed Phase III evidence / immunotherapy",
    status: "conference",
    statusLabel: "Randomized Phase III: modest PFS benefit, no OS benefit",
    geography: "Global multicenter trial; ESMO Congress 2026 presentation in Madrid",
    date: "24 October 2026",
    cancer: "PD-L1 CPS 1 or higher, HR-positive/HER2-negative locally recurrent inoperable or metastatic breast cancer after endocrine-based therapy",
    issue: "Adding pembrolizumab to first-line chemotherapy after endocrine-based treatment produced a statistically significant but small median PFS gain and no overall-survival benefit. Toxicity and discontinuation were higher, making this a mixed result rather than an unqualified positive immunotherapy signal.",
    organization: "Merck/MSD; KEYNOTE-B49 investigators",
    population: "342 reported patients with PD-L1 CPS 1 or higher HR-positive/HER2-negative advanced breast cancer; 171 per arm. Nearly all had prior CDK4/6-inhibitor exposure.",
    comparator: "Pembrolizumab plus investigator-choice chemotherapy versus placebo plus the same chemotherapy options.",
    endpoint: "Progression-free survival in the PD-L1 CPS 1 or higher population was the multiplicity-controlled primary endpoint in the reported analysis; overall survival, response, duration of response, and safety were secondary outcomes.",
    effect: "Median PFS was 6.7 versus 6.0 months, HR 0.74 (95% CI 0.58-0.95; one-sided p=0.0089). At final analysis, median OS was 21.0 versus 22.2 months, HR 1.04 (95% CI 0.81-1.33; one-sided p=0.6185). ORR was 31.6% versus 28.1%.",
    whyMatters: "The result defines the limit of a new immune-checkpoint strategy in endocrine-refractory HR-positive disease: delayed progression for some patients did not translate into longer survival and came with more treatment burden.",
    whoAffected: "Patients with PD-L1-positive HR-positive/HER2-negative advanced breast cancer after endocrine therapy; breast oncologists; biomarker laboratories; guideline panels; regulators; and payers.",
    decisionImpact: "Does not support assuming a survival advantage or routine adoption before regulatory and guideline review. The CPS 10 or higher subgroup signal is exploratory for treatment-selection purposes and should not be treated as proof of a superior threshold without interaction testing.",
    evidenceStrength: "High for the randomized PFS and OS estimates because this was a double-blind Phase III trial with long follow-up. Clinical value is constrained by the 0.7-month median PFS difference, absent OS benefit, and higher toxicity and discontinuation.",
    limitations: "Conference disclosure; slow recruitment changed the original testing plan; chemotherapy choices were heterogeneous; later-line ADC use may confound OS; subgroup analyses were not a substitute for the primary population; and no quality-of-life or cost-effectiveness result was verified.",
    indiaImpact: "Pembrolizumab and chemotherapy agents may be available in India for other indications, but no CDSCO authorization, official launch, reimbursement decision, procurement action, India subgroup, or regimen price was verified for KEYNOTE-B49.",
    cost: "Not reported for this exact regimen. No official India course price, net price, reimbursement decision, procurement figure, or cost-effectiveness result was identified.",
    nextMilestone: "Peer-reviewed full report, regulator and guideline decisions, quality-of-life and biomarker-interaction analyses, and any official India-specific action.",
    verification: "Verified from ESMO's 24 October 2026 report and cross-checked against ClinicalTrials.gov NCT04895358. Grade 3 or higher treatment-related adverse events occurred in 37.6% versus 32.7%; treatment-related discontinuation occurred in 11.2% versus 5.4%.",
    source: "https://www.esmo.org/insights-by-esmo/all-news/is-there-an-early-role-for-immunotherapy-in-endocrine-refractory-breast-cancer",
    secondarySource: "https://clinicaltrials.gov/study/NCT04895358"
  },
  {
    id: "fourlight1-atirmociclib-fulvestrant-2026",
    title: "FOURLIGHT-1 atirmociclib plus fulvestrant after CDK4/6 inhibition",
    short: "FOURLIGHT-1 randomized Phase II",
    category: "Investigational targeted therapy / CDK4 inhibition",
    status: "conference",
    statusLabel: "Peer-reviewed randomized Phase II; confirmatory Phase III pending",
    geography: "International randomized trial; ESMO Congress 2026 presentation",
    date: "24 October 2026",
    cancer: "HR-positive/HER2-negative advanced or metastatic breast cancer after prior CDK4/6-inhibitor-based therapy",
    issue: "The selective CDK4 inhibitor atirmociclib plus fulvestrant improved PFS versus investigator-choice endocrine therapy after prior CDK4/6 inhibition, but the evidence is Phase II, overall survival is immature, and subgroup results versus everolimus-exemestane were less certain.",
    organization: "Pfizer; FOURLIGHT-1 investigators",
    population: "263 randomized patients after prior CDK4/6-inhibitor-based therapy: 126 assigned to atirmociclib plus fulvestrant and 137 to investigator-choice therapy.",
    comparator: "Atirmociclib 300 mg twice daily plus fulvestrant versus prespecified investigator choice of fulvestrant alone or everolimus plus exemestane.",
    endpoint: "Investigator-assessed progression-free survival was the primary endpoint; response, duration of response, clinical benefit, overall survival, and safety were secondary endpoints.",
    effect: "Median PFS was 9.4 versus 6.6 months, HR 0.60 (95% CI 0.440-0.825; one-sided p=0.0007); 12-month PFS was 44.8% versus 22.5%. ORR was 19.3% versus 11.3% and median response duration was 14.8 versus 9.3 months.",
    whyMatters: "The result supports selective CDK4 inhibition as a possible strategy after resistance to conventional CDK4/6 inhibitors, a common clinical problem with limited biomarker-independent options.",
    whoAffected: "Patients with HR-positive/HER2-negative advanced breast cancer progressing after CDK4/6 therapy; breast oncologists; trialists; regulators; payers; and guideline panels.",
    decisionImpact: "Supports confirmatory development and trial consideration, not routine replacement of approved post-CDK4/6 options. Comparator-specific and biomarker subgroup estimates should remain exploratory.",
    evidenceStrength: "Moderate: randomized and peer-reviewed with a statistically significant primary endpoint, but Phase II size, investigator-assessed PFS, immature OS, and heterogeneous control therapy limit practice-changing certainty.",
    limitations: "Open-label Phase II; investigator-assessed primary endpoint; imbalance in baseline liver metastases; no mature OS; nominal response and subgroup tests; and uncertainty versus everolimus-exemestane. One treatment-related pneumonitis death was reported.",
    indiaImpact: "Atirmociclib is investigational. No CDSCO authorization, official India launch, reimbursement decision, procurement action, India subgroup, or regimen price was verified.",
    cost: "Not applicable as an unapproved investigational agent; no official commercial price, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "Confirmatory Phase III results, mature OS, independent-review and patient-reported outcomes, regulator decisions, and any official India development or access action.",
    verification: "Verified against the 24 October 2026 Annals of Oncology publication (DOI 10.1016/j.annonc.2026.10.1282), ESMO reporting, and ClinicalTrials.gov NCT06105632. Grade 3-4 TEAEs occurred in 37.6% versus 24.3%.",
    source: "https://doi.org/10.1016/j.annonc.2026.10.1282",
    secondarySource: "https://clinicaltrials.gov/study/NCT06105632"
  },
  {
    id: "capitello281-os-update-2026",
    title: "CAPItello-281 updated survival in PTEN-deficient mHSPC",
    short: "CAPItello-281 descriptive OS update",
    category: "Follow-up evidence / biomarker-selected targeted therapy",
    status: "conference",
    statusLabel: "Phase III follow-up; ad hoc descriptive OS analysis",
    geography: "Global randomized trial; ESMO Congress 2026 presentation",
    date: "24 October 2026",
    cancer: "PTEN-deficient de novo metastatic hormone-sensitive prostate cancer",
    issue: "Longer follow-up favored adding capivasertib to abiraterone, prednisone or prednisolone, and androgen-deprivation therapy, but the new OS analysis was ad hoc and descriptive despite an HR whose confidence interval narrowly excluded 1. It strengthens the signal without converting it into a prespecified confirmatory OS result.",
    organization: "AstraZeneca; CAPItello-281 investigators",
    population: "1,012 patients with PTEN-deficient de novo metastatic hormone-sensitive prostate cancer: 507 assigned to capivasertib plus abiraterone and 505 to placebo plus abiraterone, all with corticosteroid and androgen-deprivation therapy.",
    comparator: "Capivasertib plus abiraterone, prednisone or prednisolone, and ADT versus placebo plus the same abiraterone-based backbone.",
    endpoint: "Radiographic PFS was the original primary endpoint. This 39-month follow-up reported an ad hoc descriptive OS analysis at 42% maturity plus updated descriptive rPFS and safety.",
    effect: "Median OS was 57.4 versus 46.5 months, HR 0.82 (95% CI 0.68-0.99; descriptive p=0.044). Updated median rPFS was 35.5 versus 26.0 months, HR 0.83 (95% CI 0.70-0.99; nominal p=0.033).",
    whyMatters: "PTEN loss identifies a poor-prognosis subgroup, and a sustained PFS signal with a directionally consistent 10.9-month median OS difference supports continued biomarker-directed development and review.",
    whoAffected: "Patients with de novo PTEN-deficient mHSPC; prostate oncologists; pathologists performing validated PTEN testing; regulators; guideline panels; and payers.",
    decisionImpact: "Supports consideration in formal evidence review but must not be described as a statistically confirmed OS benefit. Treatment decisions should use approved indications and recognize the need for validated PTEN immunohistochemistry.",
    evidenceStrength: "Moderate-high for sustained randomized rPFS evidence; lower for the updated OS claim because the analysis was ad hoc, descriptive, not protocol-prespecified, and only 42% mature.",
    limitations: "Ad hoc descriptive analysis; immature OS; narrowly bounded CI; sponsor-defined PTEN immunohistochemistry threshold; no verified quality-of-life, India access, or cost-effectiveness result; and known capivasertib diarrhea, rash, hyperglycemia, and hepatic toxicity burden.",
    indiaImpact: "Capivasertib and abiraterone access in India for other settings does not establish approval for this mHSPC combination. No CDSCO authorization, official launch, reimbursement decision, procurement action, validated India testing pathway, or exact regimen price was verified.",
    cost: "Not reported for this exact regimen. No official India course price, net price, reimbursement decision, procurement figure, or cost-effectiveness result was identified.",
    nextMilestone: "Protocol-defined mature OS analysis, regulator and guideline decisions, validated PTEN-testing implementation, quality-of-life and longer safety follow-up, and any official India action.",
    verification: "Verified from the open-access Annals of Oncology 24 October 2026 trial update (DOI 10.1016/j.annonc.2026.10.097) and cross-checked against ClinicalTrials.gov NCT04493853.",
    source: "https://doi.org/10.1016/j.annonc.2026.10.097",
    secondarySource: "https://clinicaltrials.gov/study/NCT04493853"
  },
  {
    id: "keynote866-energize-perioperative-mibc-2026",
    title: "KEYNOTE-866 and ENERGIZE perioperative MIBC trials",
    short: "Two negative perioperative PD-1 MIBC trials",
    category: "Negative trials / perioperative immunotherapy",
    status: "conference",
    statusLabel: "Two randomized Phase III primary-endpoint misses; ESMO 2026 conference results",
    geography: "Global multicenter trials; ESMO Congress 2026 presentation in Madrid",
    date: "23 October 2026",
    cancer: "Cisplatin-eligible, resectable muscle-invasive bladder cancer",
    issue: "Two randomized Phase III trials failed to show a statistically significant event-free-survival benefit from adding perioperative anti-PD-1 therapy to neoadjuvant cisplatin and gemcitabine. The paired result argues against assuming that the positive perioperative durvalumab evidence represents a class effect.",
    organization: "Merck; Bristol Myers Squibb; KEYNOTE-866 and ENERGIZE investigators",
    population: "KEYNOTE-866 enrolled 907 participants (453 pembrolizumab, 454 placebo); ENERGIZE enrolled 653 participants (325 nivolumab plus chemotherapy followed by nivolumab, 328 chemotherapy alone). All were cisplatin-eligible surgical candidates with resectable MIBC.",
    comparator: "Perioperative pembrolizumab or nivolumab added to neoadjuvant cisplatin-gemcitabine versus matched placebo plus chemotherapy in KEYNOTE-866 or chemotherapy alone in ENERGIZE, followed by radical surgery.",
    endpoint: "Event-free survival was the KEYNOTE-866 primary endpoint and an ENERGIZE co-primary endpoint; ENERGIZE also tested pathologic complete response as a co-primary endpoint. Overall survival, response, and safety were secondary or descriptive where hierarchical testing stopped.",
    effect: "KEYNOTE-866: median EFS 74.1 months versus not reached, HR 0.88 (95% CI 0.71-1.10; p=0.1366); pCR 44.4% versus 35.8%; OS HR 1.00 (95% CI 0.79-1.27). ENERGIZE: median EFS not reached versus 67.6 months, HR 0.94 (95.74% CI 0.71-1.25; p=0.6697); pCR 39.1% versus 29.6%, difference 9.5% (99.91% CI -2.6 to 21.6); descriptive OS HR 0.88 (95% CI 0.64-1.21).",
    whyMatters: "The result changes interpretation of perioperative checkpoint inhibition in MIBC: activity cannot be generalized across agents, trial designs, chemotherapy delivery, populations, and treatment sequences. Negative evidence can prevent unsupported substitution or extrapolation.",
    whoAffected: "Cisplatin-eligible patients with resectable MIBC; urologic oncologists; medical oncologists; surgeons; guideline panels; regulators; payers; and trial designers.",
    decisionImpact: "Do not adopt either investigational pembrolizumab or nivolumab regimen on the basis of higher pCR alone, and do not infer superiority of durvalumab from indirect cross-trial comparison. Treatment decisions should follow approved labels and direct evidence for the exact regimen and population.",
    evidenceStrength: "High for the negative primary-endpoint conclusion because both were large randomized Phase III trials with mature follow-up. Comparative interpretation across different perioperative regimens remains limited because there was no head-to-head checkpoint-inhibitor comparison.",
    limitations: "Conference disclosure; full subgroup, treatment-exposure, surgery-timing, quality-of-life, and long-term safety analyses are incomplete. KEYNOTE-866 pCR was not identified as a multiplicity-controlled primary endpoint in the reported package, and ENERGIZE OS became descriptive after the EFS testing condition failed. Cross-trial class-effect explanations remain hypotheses.",
    indiaImpact: "No CDSCO authorization, India-specific result, guideline adoption, reimbursement decision, procurement action, official price, or announced India launch was verified for either perioperative regimen. Pembrolizumab and nivolumab availability in other indications does not establish approval or access for this use.",
    cost: "Not reported for either investigational perioperative regimen. No official India regimen price, payer decision, procurement figure, or cost-effectiveness analysis was identified.",
    nextMilestone: "Peer-reviewed complete reports, prespecified subgroup and exposure analyses, mature overall survival and patient-reported outcomes, regulator and guideline review, and any official India-specific action.",
    verification: "Verified from ESMO's 23 October 2026 official result report and cross-checked against ClinicalTrials.gov NCT03924856 and NCT03661320. Grade 3-5 treatment-emergent adverse events in KEYNOTE-866 were 80.2% versus 75.1%; grade 3 or higher treatment-related adverse events in ENERGIZE were 50.0% versus 49.5%.",
    source: "https://www.esmo.org/insights-by-esmo/all-news/are-the-benefits-of-peri-operative-immunotherapy-in-resectable-bladder-cancer-being-called-into-question",
    secondarySource: "https://clinicaltrials.gov/study/NCT03924856"
  },
  {
    id: "starboard-triplet-braf-melanoma-2026",
    title: "STARBOARD first-line triplet in BRAF V600-mutant melanoma",
    short: "STARBOARD triplet Phase III",
    category: "Investigational therapy / targeted-immunotherapy combination",
    status: "conference",
    statusLabel: "Positive non-registrational randomized Phase III; OS immature",
    geography: "International multicenter trial; ESMO Congress 2026 presentation in Madrid",
    date: "23 October 2026",
    cancer: "Previously untreated unresectable locally advanced or metastatic BRAF V600-mutant melanoma",
    issue: "STARBOARD reported substantially longer progression-free survival with concurrent encorafenib, binimetinib, and pembrolizumab than with pembrolizumab alone, alongside substantially more grade 3-4 toxicity. The sponsor describes the study as non-registrational, and the trial does not answer whether concurrent triplet therapy improves overall survival versus current sequential or dual-checkpoint strategies.",
    organization: "Pfizer; Merck; STARBOARD investigators",
    population: "Randomized Phase III participants with previously untreated BRAF V600E/K-positive unresectable locally advanced or metastatic melanoma; 110 patients were reported in each randomized arm in the ESMO result package.",
    comparator: "Encorafenib plus binimetinib plus pembrolizumab versus placebo plus pembrolizumab. The comparator was not nivolumab-ipilimumab, BRAF-MEK targeted therapy, or a prespecified sequential immunotherapy-to-targeted-therapy strategy.",
    endpoint: "Blinded independent central-review progression-free survival was the primary efficacy endpoint; objective response, overall survival, and safety were additional outcomes.",
    effect: "Median PFS was 33.0 versus 3.4 months, HR 0.33 (90% CI 0.24-0.46; p<0.0001). Objective response was 70.0% versus 32.7% (odds ratio 4.9; p<0.0001). Overall survival was immature with a reported favorable trend but no mature effect estimate supporting a survival conclusion.",
    whyMatters: "The magnitude of PFS and response improvement makes concurrent pathway and immune targeting clinically important to study, especially for patients who need rapid disease control. The added toxicity and unresolved survival and sequencing questions prevent automatic practice adoption.",
    whoAffected: "Patients with advanced BRAF V600-mutant melanoma; melanoma oncologists; molecular-testing teams; guideline panels; regulators; payers; and trial designers evaluating concurrent versus sequential strategies.",
    decisionImpact: "Supports further evaluation and informed trial discussion, not routine substitution for approved first-line strategies. It does not establish superiority over dual-checkpoint immunotherapy or optimal sequencing of immunotherapy and BRAF-MEK inhibition.",
    evidenceStrength: "High for randomized PFS and response evidence; incomplete for practice change because the trial is non-registrational, overall survival is immature, the confidence level reported for the PFS interval was 90%, and key contemporary strategy comparisons were absent.",
    limitations: "Conference-only result; non-registrational study; modest randomized sample; immature OS and quality-of-life evidence; pembrolizumab monotherapy comparator; no direct sequential-strategy comparison; and no basis for cross-trial superiority claims against other approved melanoma regimens.",
    indiaImpact: "BRAF testing and the component medicines may be available in India for other indications, but no CDSCO authorization for the STARBOARD triplet, official India launch, reimbursement decision, procurement action, India-specific subgroup, or regimen price was verified.",
    cost: "Not reported. The triplet adds two continuous oral targeted agents to pembrolizumab; no official India course price, net price, reimbursement decision, procurement figure, or cost-effectiveness result was identified.",
    nextMilestone: "Mature overall survival, patient-reported outcomes, peer-reviewed publication, clarification of development and regulatory plans, comparison with sequential and dual-checkpoint strategies, and any official India action.",
    verification: "Verified from ESMO's official 23 October 2026 congress report and cross-checked against the STARBOARD registry NCT04657991, the UK Health Research Authority study summary, and Pfizer's official ESMO programme. Grade 3-4 adverse events were reported in 70.0% versus 39.1%, with no new safety signal or treatment-related death reported.",
    source: "https://www.esmo.org/insights-by-esmo/all-news/first-line-triplet-regimen-significantly-prolongs-progression-free-survival-in-braf-v600-mutant-melanoma",
    secondarySource: "https://clinicaltrials.gov/study/NCT04657991"
  },
  {
    id: "talent-tdxd-early-breast-cancer-2026",
    title: "TALENT neoadjuvant trastuzumab deruxtecan in early breast cancer",
    short: "TALENT low-pCR Phase II",
    category: "Negative or neutral early-phase treatment signal",
    status: "conference",
    statusLabel: "Final investigator-initiated Phase II; no randomized control",
    geography: "United States multicenter investigator-initiated study; ESMO Congress 2026 presentation",
    date: "23 October 2026",
    cancer: "Stage II-III hormone-receptor-positive, HER2-low early breast cancer",
    issue: "Final TALENT results showed low pathological complete-response and near-complete-response rates after neoadjuvant trastuzumab deruxtecan with or without anastrozole, despite higher radiographic response. Metastatic HER2-low efficacy should not be assumed to translate into curative-intent pathological response.",
    organization: "TALENT investigators; investigator-initiated collaboration involving trastuzumab deruxtecan",
    population: "132 patients with HR-positive, HER2-low stage II-III breast cancer across T-DXd alone, T-DXd plus anastrozole, and a later-added T-DXd-then-chemotherapy arm.",
    comparator: "No concurrent standard neoadjuvant control. Arms evaluated T-DXd alone, T-DXd plus anastrozole, or T-DXd followed by chemotherapy; the study was not designed to compare the arms.",
    endpoint: "Pathological complete response and residual cancer burden 0/1; radiographic objective response and safety were also reported.",
    effect: "pCR was 7% with T-DXd alone, 3% with T-DXd plus anastrozole, and 9% with T-DXd followed by chemotherapy. RCB0/1 rates were 16%, 17%, and 17%; objective response rates were 62%, 66%, and 72%, respectively.",
    whyMatters: "The discordance between imaging response and residual pathological disease is directly relevant to curative-intent development and surgical planning. It cautions against moving an active metastatic ADC into routine neoadjuvant use without stronger comparative evidence.",
    whoAffected: "Patients with HR-positive, HER2-low early breast cancer; breast oncologists; surgeons; radiologists; pathologists; trial designers; and guideline groups evaluating neoadjuvant ADC strategies.",
    decisionImpact: "Does not support routine neoadjuvant T-DXd for this population outside a trial. Radiographic shrinkage should not be equated with eradication of invasive disease, surgical de-escalation, or long-term survival benefit.",
    evidenceStrength: "Moderate for identifying a low pathological-response signal in a prospective investigator-initiated study; low for comparative clinical benefit because there was no randomized control, arms were not designed for comparison, and long-term event and survival outcomes are unavailable.",
    limitations: "Small noncomparative Phase II; arm C was added later with baseline imbalances; no standard neoadjuvant control; no event-free or overall-survival conclusion; surgical downstaging outcomes were not reported; and pathological response is a surrogate whose meaning varies by breast-cancer subtype.",
    indiaImpact: "No India site or subgroup, CDSCO authorization for this neoadjuvant use, official India launch, reimbursement decision, procurement action, course price, or India surgical-pathway evidence was reported or verified.",
    cost: "Not reported. No official neoadjuvant course price, India price, reimbursement decision, procurement figure, or cost-effectiveness result was identified.",
    nextMilestone: "Randomized controlled neoadjuvant evidence, event-free and overall survival, complete surgical outcomes, biomarker analyses, longer safety follow-up, guideline review, and any official India-specific action.",
    verification: "Verified from ESMO's official 23 October 2026 report of LBA23. Three grade 2 drug-related interstitial-lung-disease events were reported, treatment-related adverse events caused 10 discontinuations, and one death occurred in the T-DXd-alone arm; causality details for that death were not reported in the source summary.",
    source: "https://www.esmo.org/insights-by-esmo/all-news/low-rates-of-pathological-complete-response-reported-with-trastuzumab-deruxtecan-in-early-breast-cancer",
    secondarySource: "https://clinicaltrials.gov/study/NCT04553770"
  },
  {
    id: "dewi-dostarlimab-gastric-watch-wait-2026",
    title: "DEWI dostarlimab watch-and-wait in localized gastric or GEJ cancer",
    short: "DEWI organ-preservation interim signal",
    category: "Care delivery / organ preservation / investigational immunotherapy",
    status: "conference",
    statusLabel: "First interim single-arm Phase II; 24 evaluable patients",
    geography: "France and Italy; GERCOR-GONO academic trial; ESMO Congress 2026 presentation",
    date: "23 October 2026",
    cancer: "Localized cT2-T4, M0 dMMR/MSI-H gastric or gastroesophageal-junction adenocarcinoma",
    issue: "The first DEWI interim analysis suggests that a biomarker-selected subset can sustain clinical complete response for one year after dostarlimab and enter intensive watch-and-wait rather than immediate surgery. The cohort is too small and immature to establish surgery omission as standard care.",
    organization: "GERCOR; GONO; academic investigators; dostarlimab supplied within the study",
    population: "The trial enrolled 60 patients; the first planned interim analysis included 24 evaluable patients, median age 65 years, with nine GEJ and 15 gastric cancers. Eligible disease was localized dMMR/MSI-H cT2-T4 NxM0 with performance status 0-1.",
    comparator: "No randomized comparator. Patients received four cycles of dostarlimab 500 mg every three weeks, were reassessed at 12 and 24 weeks, and either continued dostarlimab with watch-and-wait after clinical complete response or proceeded to surgery.",
    endpoint: "Clinical complete response at one year without surgery, defined using endoscopy with negative biopsies and CT imaging. Survival, surgical pathology, recurrence, and safety were secondary or follow-up outcomes.",
    effect: "Fifteen of 24 evaluable patients achieved one-year clinical complete response without surgery (62.5%). No relapse or death was reported among those 15 after 16.2 months median follow-up. Nine patients underwent surgery and all had R0 resection; one metastatic progression and one postoperative death occurred among patients without one-year cCR.",
    whyMatters: "Avoiding gastrectomy or esophagectomy could materially change long-term function and quality of life for highly selected dMMR/MSI-H patients. The signal also reinforces universal MMR/MSI testing while making surveillance and salvage capability central to the care decision.",
    whoAffected: "Patients with localized dMMR/MSI-H gastric or GEJ adenocarcinoma; gastrointestinal oncologists; surgeons; endoscopists; radiologists; pathologists; multidisciplinary tumor boards; and organ-preservation trial groups.",
    decisionImpact: "Supports clinical-trial referral and multidisciplinary discussion, not routine omission of surgery. A clinical complete response based on current endoscopy, biopsy, and imaging criteria is not yet a validated substitute for pathological assessment or long-term cure.",
    evidenceStrength: "Early prospective signal with protocol-defined response and independent monitoring oversight; low certainty for practice change because only 24 patients were evaluable, there was no control arm, follow-up was short, and response assessment and treatment duration remain unsettled.",
    limitations: "First interim analysis; small single-arm cohort; 36 enrolled patients not yet represented in the one-year efficacy analysis; no randomized survival or quality-of-life comparison; possible missed residual disease despite negative biopsy and imaging; intensive surveillance and salvage requirements; and no validated universal cCR definition.",
    indiaImpact: "No India site or subgroup, CDSCO authorization for this localized gastric or GEJ strategy, validated India watch-and-wait pathway, official launch, reimbursement decision, procurement action, course price, or surveillance-capacity assessment was reported or verified.",
    cost: "Not reported. The strategy combines immunotherapy with repeated endoscopy, biopsies, cross-sectional imaging, and salvage-surgery capacity; no official India programme cost, medicine price, reimbursement decision, procurement figure, or cost-effectiveness result was identified.",
    nextMilestone: "Updated analysis of the full 60-patient cohort, longer recurrence and survival follow-up, standardized cCR criteria, surgical and salvage outcomes, patient-reported outcomes, randomized or externally controlled validation, and any official India action.",
    verification: "Verified from ESMO's official 23 October 2026 report and cross-checked against ClinicalTrials.gov NCT06059495 and the French National Cancer Institute trial registry. Grade 3-4 dostarlimab-related adverse events occurred in five of 24 patients (21%); three of nine operated patients had an anastomotic fistula.",
    source: "https://www.esmo.org/insights-by-esmo/all-news/selected-patients-with-gastro-oesophageal-adenocarcinoma-benefit-from-a-dostarlimab-watch-and-wait-strategy",
    secondarySource: "https://clinicaltrials.gov/study/NCT06059495"
  },
  {
    id: "who-cervical-screening-coverage-and-scale-up-2026",
    title: "WHO global cervical-screening coverage gap and national scale-up actions",
    short: "WHO cervical-screening coverage and scale-up",
    category: "Screening / prevention / public-health implementation",
    status: "systems",
    statusLabel: "Authoritative global estimates and official programme-status update",
    geography: "Global, with programme updates from Brazil, Cabo Verde, El Salvador, New Zealand, Sierra Leone, Liberia, Zambia, and other countries",
    date: "17 November 2026",
    cancer: "Cervical cancer prevention, HPV-based screening, precancer treatment, and elimination programmes",
    issue: "WHO reported that three in five women aged 30-49 had never been screened for cervical cancer and highlighted a severe income-related gap in HPV testing. The same official update documented concrete national changes, including public HPV DNA testing across 26 of Brazil's 27 federal units and New Zealand's plan to make cervical screening free for all eligible women from March 2027.",
    organization: "World Health Organization; national health ministries and public-health agencies cited by WHO",
    population: "The underlying Lancet Global Health analysis estimated 2022 coverage across 194 WHO member states and eight associated countries and territories. WHO's 17 November implementation update covered women eligible for cervical screening and national programmes at different stages of HPV-test adoption and treatment-capacity expansion.",
    comparator: "Coverage was compared across screening intervals, test types, and country income groups; this was a review and synthetic analysis rather than assignment to an intervention. Country programme actions were descriptive and not evaluated against matched control systems.",
    endpoint: "Any-method and HPV-test-based cervical-screening coverage among women aged 30-49 years, plus official evidence of policy adoption, public financing, geographic rollout, workforce training, and screening-to-treatment capacity.",
    effect: "Globally, 38% (95% CI 33-43) of women aged 30-49 had ever been screened and 35% (95% CI 30-39) had been screened within five years. Five-year any-method coverage was 26% (95% CI 21-31) in low- and middle-income countries versus 74% (95% CI 64-84) in high-income countries. Five-year HPV-test coverage was 8% (95% CI 6-9) globally, 2% (95% CI 2-3) in low- and middle-income countries, and 32% (95% CI 25-40) in high-income countries.",
    whyMatters: "Screening and treatment of precancer can prevent cervical cancer in women who were not protected by vaccination. The coverage gap and the weak transition to HPV testing identify where organised outreach, laboratory capacity, follow-up, treatment, financing, and data systems can change incidence and mortality.",
    whoAffected: "Women aged 30-49 who have never been screened, especially those in low- and middle-income countries; people who screen positive and need timely treatment; national elimination programmes; laboratories; primary-care and women's-health teams; ministries; payers; and implementation partners.",
    decisionImpact: "Supports prioritising organised HPV-based screening with a funded pathway from positive test to diagnosis and precancer treatment, and measuring coverage by geography and socioeconomic group. It does not establish that the cited country programmes have already reduced cancer incidence or mortality, and one country's rollout should not be treated as evidence for another setting.",
    evidenceStrength: "High for the direction and scale of the global coverage gap because the estimates used a defined WHO-led synthesis and country consultation across 202 settings. High for the existence of the cited official policy and rollout actions; low-to-moderate for health outcome impact because the programmes are at different implementation stages and comparative cancer outcomes were not reported.",
    limitations: "Only eight countries had complete data across all ages and screening intervals; 23 countries without information required modelling from other countries. Confidence intervals may not capture all uncertainty, estimates exclude HPV-test rollouts after 2022, and the analysis does not measure programme quality, timely follow-up, treatment completion, incidence, or mortality. The 17 November country examples are heterogeneous and not a comparative effectiveness study.",
    indiaImpact: "WHO's update did not report a new India screening policy, funded scale-up, procurement action, coverage estimate, price, reimbursement decision, or implementation outcome. India appeared in the World Cervical Cancer Elimination Day campaign, but no substantive India access change was inferred from campaign participation.",
    cost: "Not reported at global or India programme level. New Zealand announced free cervical screening for eligible women from March 2027, but the WHO update did not provide a budget, unit cost, procurement price, reimbursement mechanism, or cost-effectiveness estimate for the cited programmes.",
    nextMilestone: "WHO's planned coverage-estimate update by 2027; post-2022 HPV-test rollout data; screening-positive follow-up and treatment-completion measures; subnational equity reporting; programme budgets and procurement data; and incidence and mortality trends linked to organised screening expansion.",
    verification: "Verified from WHO's 17 November 2026 departmental update and cross-checked against the peer-reviewed Lancet Global Health estimate record. The policy examples are attributed to WHO and linked national sources; no causal outcome claim is made.",
    source: "https://www.who.int/news/item/17-11-2026-countries-expand-cervical-cancer-screening-and-treatment--bringing-elimination-closer",
    secondarySource: "https://pubmed.ncbi.nlm.nih.gov/42874626/"
  },
  {
    id: "who-ncd-inequality-cancer-screening-2026",
    title: "WHO global NCD inequality assessment and cancer-screening gaps",
    short: "WHO cancer-screening inequality assessment",
    category: "Equity / screening / public-health data",
    status: "systems",
    statusLabel: "Authoritative global descriptive assessment; not an intervention trial",
    geography: "Global; within-country analyses using multicountry data collected over the past decade",
    date: "20 October 2026",
    cancer: "Cervical, breast, and colorectal cancer screening; broader cancer-care equity data gaps",
    issue: "WHO published the first comprehensive global assessment of within-country inequalities across noncommunicable diseases. Its cancer chapter found persistent economic, education, and residence-related gaps in screening, especially for cervical cancer in low- and middle-income countries, while documenting major gaps in comparable disaggregated data across the cancer-care continuum.",
    organization: "World Health Organization, Data, Digital Health, Analytics and AI Department",
    population: "The full report used nine multicountry data sources and 35 NCD indicators. The cancer chapter analysed self-reported lifetime cervical, breast, and colorectal screening coverage using DHS, EHIS, and STEPS data; cervical-screening comparisons covered varying groups of 15-43 countries depending on source and inequality dimension.",
    comparator: "Within-country population strata by economic status, education, place of residence, employment, sex, or age, depending on indicator and data availability. This was descriptive monitoring rather than assignment to an intervention or control.",
    endpoint: "Coverage of cancer screening and the magnitude and direction of inequalities between population subgroups. The report did not evaluate a screening intervention's effect on cancer incidence, stage, mortality, survival, or quality of life.",
    effect: "For cervical screening in 22 predominantly low- and middle-income DHS countries, median lifetime coverage among women aged 30-49 years rose from 5.9% in the poorest quintile to 29.6% in the richest; median coverage was 7.2% among the least educated versus 18.4% among the most educated, and 9.8% in rural versus 18.8% in urban groups. In STEPS countries, the corresponding medians were 18.3% versus 39.8% by education and 15.7% versus 26.4% by residence. These cross-country subgroup medians are indicative and are not pooled causal effect estimates.",
    whyMatters: "National averages can conceal groups with very low screening access. Disaggregated monitoring can change where outreach, screening capacity, navigation, financing, and follow-up resources are directed, particularly for cervical-cancer elimination programmes.",
    whoAffected: "Women with low income or education and rural communities with lower cervical-screening access; people with disabilities or migration-related barriers; national cancer-control programmes; screening providers; health ministries; funders; and equity-monitoring teams.",
    decisionImpact: "Supports routine subgroup reporting alongside national screening averages and equity-targeted programme design. It does not identify a single preferred screening technology, prove that a particular outreach intervention improves outcomes, or justify transferring one country's inequality estimate to another.",
    evidenceStrength: "High for the existence and direction of documented inequalities because WHO synthesized nine authoritative multicountry data sources using a defined inequality-monitoring framework. Moderate-to-low for precise cross-country magnitude and implementation conclusions because survey years, age ranges, screening definitions, protocols, and country coverage differed.",
    limitations: "Cancer analysis was restricted mainly to self-reported lifetime screening, with only 15-31 countries available for several DHS/STEPS inequality dimensions and no comparable global disaggregated datasets for diagnosis, treatment, survival, palliative care, or mortality. Data sources differed in age ranges, survey periods, protocols, and indicator measurement; the report labels cross-source results indicative and does not establish causality or intervention effectiveness.",
    indiaImpact: "The report's literature review notes low breast- and cervical-cancer testing in India and lower participation among poor, non-educated, and rural women, with greater economic inequality in rural areas. It does not report a new India policy, programme target, procurement action, implementation budget, state-level estimate, or measured improvement; those remain unverified in this review.",
    cost: "Not applicable as a treatment price. The report and advocacy brief did not provide an India programme budget, screening unit cost, procurement figure, reimbursement change, or cost-effectiveness estimate.",
    nextMilestone: "WHO's 22 October report-launch webinar; national and subnational disaggregated baselines; equity targets tied to organised screening programmes; comparable indicators across prevention, diagnosis, treatment, survivorship, palliative care, and mortality; and measured implementation outcomes in India and other countries.",
    verification: "Verified from WHO's 20 October 2026 185-page global report, same-day departmental update, and accompanying advocacy brief. The report analysed 35 indicators across up to eight inequality dimensions and explicitly cautions that cancer-screening comparisons are limited by data availability and comparability.",
    source: "https://www.who.int/publications/i/item/9789240125018",
    secondarySource: "https://www.who.int/wallisandfutuna/news/detail-global/20-10-2026-who-report-examines-inequalities-in-noncommunicable-diseases-and-their-risk-factors"
  },
  {
    id: "ema-october-2026-oncology-chmp-package",
    title: "EMA October 2026 oncology decision package",
    short: "October CHMP oncology package",
    category: "Regulatory policy / portfolio decisions",
    status: "systems",
    statusLabel: "Official CHMP opinions, withdrawals, and non-recommendation; EC decisions pending where applicable",
    geography: "European Union",
    date: "16 October 2026",
    cancer: "Pancreatic cancer, breast cancer, multiple myeloma, prostate cancer, and pediatric acute myeloid leukemia",
    issue: "EMA published a mixed oncology package from the 12-15 October CHMP meeting: positive opinions for Rasonque in metastatic pancreatic cancer and for new Talvey and Tukysa indications; withdrawals of Ibrance and Truqap extension applications; and a non-recommendation for pediatric Mylotarg with mitoxantrone and cytarabine.",
    organization: "European Medicines Agency Committee for Medicinal Products for Human Use; relevant marketing-authorisation holders",
    population: "Adults with previously treated metastatic pancreatic adenocarcinoma; adults with relapsed or refractory multiple myeloma after at least one prior therapy; adults receiving first-line maintenance for unresectable or metastatic HER2-positive breast cancer; adults with HR-positive/HER2-positive advanced breast cancer or PTEN-deficient metastatic hormone-sensitive prostate cancer covered by withdrawn applications; and children aged 1 to under 18 years with newly diagnosed CD33-positive AML covered by the non-recommended Mylotarg application.",
    comparator: "Not applicable as a single comparison. Each decision used its own application and evidence package; the pediatric Mylotarg main study compared one versus three doses without a no-Mylotarg arm, while a supportive study compared chemotherapy with versus without Mylotarg.",
    endpoint: "Regulatory outcomes were CHMP positive opinions, applicant withdrawals, or non-recommendation. Treatment-specific clinical endpoints remain those of each supporting application and are not pooled across products.",
    effect: "Positive opinions: Rasonque for metastatic pancreatic cancer after at least one prior treatment; Talvey with daratumumab and pomalidomide or with daratumumab after at least one prior therapy; and Tukysa with trastuzumab and pertuzumab as maintenance after first-line chemotherapy. Pfizer withdrew the Ibrance HR-positive/HER2-positive maintenance extension and AstraZeneca withdrew the Truqap PTEN-deficient metastatic hormone-sensitive prostate-cancer extension; reasons and complete assessment data were not reported in the meeting highlights. EMA did not recommend pediatric Mylotarg because the 515-child main study did not establish improved event-free survival, lacked a no-Mylotarg comparator, and had limited safety collection; the supportive study improved EFS but not OS and had more deaths after complete remission.",
    whyMatters: "The package changes the European regulatory trajectory for several high-impact oncology regimens and prevents US approvals or positive trial results from being mistaken for EU authorisation. It also preserves negative and withdrawn outcomes that materially affect treatment availability and evidence interpretation.",
    whoAffected: "Patients and clinicians in the EU; pancreatic, breast, prostate, myeloma, and pediatric leukemia teams; regulators; guideline developers; payers; sponsors; and access teams tracking cross-jurisdictional divergence.",
    decisionImpact: "The positive opinions require European Commission decisions before the new EU uses are authorised. The withdrawn Ibrance and Truqap applications do not change their existing EU indications, and the Mylotarg outcome means the proposed pediatric combination is not authorised; none of these outcomes should be inferred to alter separate FDA labels.",
    evidenceStrength: "High for the regulatory status because EMA published the outcomes and treatment-specific opinion pages. Clinical-effect certainty varies by product; the package is not a cross-treatment efficacy comparison.",
    limitations: "European Commission decisions were pending for the positive opinions; reasons and full assessment details for the Ibrance and Truqap withdrawals were not available in the meeting highlights; products, indications, trial designs, endpoints, and maturity differ; no cross-trial superiority inference is valid; and the package does not establish India regulatory or access status.",
    indiaImpact: "No CDSCO authorization, India label change, official India launch date, price, reimbursement decision, procurement action, or India-specific implementation milestone was reported or verified for these EU outcomes. EU status should not be used as a proxy for Indian approval.",
    cost: "Not reported or not applicable at package level. No official EU net prices, India prices, reimbursement decisions, procurement figures, or cost-effectiveness results were included in the EMA meeting package.",
    nextMilestone: "European Commission decisions and updated product information for positive opinions; publication of full withdrawal assessments for Ibrance and Truqap; mature confirmatory evidence and post-authorisation obligations where applicable; and any official CDSCO or India access action.",
    verification: "Verified from EMA's 16 October 2026 CHMP meeting highlights, treatment-specific Talvey and Tukysa opinion pages, and the official Mylotarg pediatric assessment Q&A. Existing US treatment dossiers remain separate and are not represented as EU authorisations.",
    source: "https://www.ema.europa.eu/en/news/meeting-highlights-committee-medicinal-products-human-use-chmp-12-15-october-2026",
    secondarySource: "https://www.ema.europa.eu/en/documents/medicine-qa/questions-answers-outcome-assessment-use-mylotarg-treatment-acute-myeloid-leukaemia-children_en.pdf"
  },
  {
    id: "neonipiga-nivolumab-ipilimumab-msi-gastric-2026",
    title: "NEONIPIGA perioperative immunotherapy in localized dMMR/MSI-H gastric cancer",
    short: "NEONIPIGA long-term Phase II",
    category: "Investigational therapy / organ-preservation signal",
    status: "conference",
    statusLabel: "Peer-reviewed single-arm Phase II; durable outcomes without comparative survival proof",
    geography: "France; multicenter academic trial",
    date: "15 October 2026",
    cancer: "Localized cT2-T4, M0 dMMR/MSI-H gastric or gastroesophageal-junction adenocarcinoma",
    issue: "JAMA Oncology published long-term NEONIPIGA follow-up after neoadjuvant nivolumab plus ipilimumab, surgery, and adjuvant nivolumab. Four-year survival remained high, but the 32-patient single-arm study did not show a survival advantage over surgery-only outcomes reported elsewhere and does not establish nonoperative management.",
    organization: "GERCOR; French academic oncology and surgery centers",
    population: "Thirty-two surgery-eligible adults with localized dMMR/MSI-H gastric or GEJ adenocarcinoma were enrolled; 16 had gastric and 16 GEJ cancer. Twenty-nine underwent surgery, while three did not: one had metastatic disease and two refused surgery.",
    comparator: "No concurrent control. Outcomes were interpreted against historical or external surgery-based experience and cannot establish comparative survival benefit.",
    endpoint: "Long-term secondary endpoints were event-free survival and overall survival after six doses of neoadjuvant nivolumab plus two doses of ipilimumab, planned surgery, and nine adjuvant nivolumab cycles. Pathologic complete response was the previously reported primary endpoint.",
    effect: "At 48.3 months median follow-up, four-year OS was 84.1% (95% CI 65.8-93.0) in all 32 patients and four-year EFS was 83.5% (95% CI 64.8-92.8) among 31 surgery-eligible patients. Seventeen of 29 surgical specimens had pCR (59%). All three patients who did not undergo surgery had a clinical complete response, but one later died from an unrelated cause. One cerebral-metastatic relapse occurred.",
    whyMatters: "dMMR/MSI-H gastric and GEJ cancers may be unusually sensitive to checkpoint blockade. Durable responses and high pCR support randomized perioperative and carefully monitored organ-preservation research, while also highlighting that response alone is not proof that surgery can be omitted.",
    whoAffected: "Patients with localized dMMR/MSI-H gastric or GEJ adenocarcinoma; gastrointestinal oncologists; surgeons; endoscopists; molecular-pathology teams; multidisciplinary tumor boards; and trial groups testing organ preservation.",
    decisionImpact: "Supports universal MMR/MSI testing and clinical-trial discussion. It does not justify routine omission of surgery, prove superiority over surgery-based care, or define a validated surveillance and salvage pathway outside a trial.",
    evidenceStrength: "Moderate as a durable prospective signal: peer-reviewed multicenter Phase II follow-up with nearly four years of observation, but only 32 patients, no randomized comparator, wide confidence intervals, and only three nonsurgical cases.",
    limitations: "Small single-arm study; one participant was found to have metastatic disease; only 44% completed all planned treatment; survival comparison is indirect; clinical complete response assessment and salvage surveillance are not validated for routine surgery omission; no randomized quality-of-life or cost analysis; and one postoperative death was treatment related.",
    indiaImpact: "MMR/MSI testing and nivolumab/ipilimumab may be available in India in other settings, but no Indian site or subgroup, CDSCO authorization for this perioperative regimen, organ-preservation pathway, official course price, reimbursement decision, procurement action, or announced India launch was reported or verified.",
    cost: "Multi-agent checkpoint blockade, major surgery, pathology, imaging, endoscopy, and prolonged follow-up; no official regimen cost, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported for this strategy.",
    nextMilestone: "Randomized perioperative trials, prospective nonoperative-management protocols with standardized complete-response assessment and salvage criteria, mature recurrence patterns and patient-reported outcomes, guideline review, and any India-specific regulatory or access action.",
    verification: "Verified from the 15 October 2026 JAMA Oncology publication and cross-checked against ClinicalTrials.gov NCT04006262. Neoadjuvant and adjuvant grade 3/4 treatment-related adverse events occurred in 19% and 17%, respectively; no additional late toxic effects were reported.",
    source: "https://jamanetwork.com/journals/jamaoncology/article-abstract/2855333",
    secondarySource: "https://clinicaltrials.gov/study/NCT04006262"
  },
  {
    id: "rectal-tnt-watch-and-wait-qol-2026",
    title: "Rectal-cancer organ preservation after total neoadjuvant therapy",
    short: "Watch-and-wait QOL after TNT",
    category: "Care delivery / organ preservation / quality of life",
    status: "conference",
    statusLabel: "Peer-reviewed post hoc cohort; clinically meaningful QOL association",
    geography: "Germany; 19-center phase II trial cohorts",
    date: "15 October 2026",
    cancer: "Locally advanced cT3-cT4 or node-positive rectal adenocarcinoma after total neoadjuvant therapy",
    issue: "A JAMA Network Open post hoc cohort analysis compared long-term patient-reported quality of life and function among selected complete responders managed with watch-and-wait versus patients proceeding to total mesorectal excision after total neoadjuvant therapy.",
    organization: "CAO/ARO/AIO-12 and CAO/ARO/AIO-16 investigators; German academic cancer centers",
    population: "The analysis included 385 trial participants: 56 entered an initial watch-and-wait pathway and 329 underwent immediate total mesorectal excision. Baseline questionnaires were available for 346 patients, falling to 185 at five years; sustained clinical complete response at three years was documented in 29 patients.",
    comparator: "Selected initial watch-and-wait after complete or near-complete clinical response versus immediate total mesorectal excision. Management was not randomized, and adjusted longitudinal and matched analyses cannot eliminate selection bias.",
    endpoint: "Prospectively collected EORTC QLQ-C30, EORTC QLQ-CR29, and Wexner scores through five years, with a prespecified five-point threshold for clinically meaningful QOL differences.",
    effect: "Watch-and-wait was associated with clinically meaningful advantages for fecal incontinence (-21.2; 95% CI -30.0 to -12.3), stool frequency (-19.8; 95% CI -27.6 to -11.9), embarrassment (-17.0; 95% CI -27.4 to -6.6), social functioning (+9.7; 95% CI 1.1-18.3), physical functioning (+10.2; 95% CI 4.1-16.3), role functioning (+13.9; 95% CI 4.9-22.9), and global health status (+9.2; 95% CI 3.2-15.2).",
    whyMatters: "For carefully selected complete responders, avoiding rectal resection may preserve bowel function, social functioning, and overall quality of life. These outcomes matter directly to shared decisions and should be considered alongside oncologic control and the burden of intensive surveillance.",
    whoAffected: "Patients with locally advanced rectal cancer who achieve complete clinical response after TNT; colorectal surgeons; medical and radiation oncologists; radiologists; endoscopists; stoma and survivorship teams; and shared-decision programs.",
    decisionImpact: "Supports explicit discussion of long-term functional trade-offs and use of structured multidisciplinary watch-and-wait programs for appropriately selected responders. It does not prove oncologic equivalence, remove the need for intensive surveillance, or support watch-and-wait for incomplete responders.",
    evidenceStrength: "Moderate-to-low for causal comparison: patient-reported outcomes were collected prospectively across two trials and differences were clinically substantial, but this was an unplanned post hoc nonrandomized analysis with a small selected watch-and-wait cohort and declining questionnaire completion.",
    limitations: "Management selection was not randomized; watch-and-wait patients had more favorable baseline features; residual confounding and response-selection bias remain; only 56 entered watch-and-wait and 29 sustained response at three years; questionnaire availability fell to 48.1% at five years; recurrence, salvage surgery, and disease-free-survival comparisons were not the primary causal question.",
    indiaImpact: "The findings may inform shared decision-making in Indian multidisciplinary rectal-cancer programs, but no Indian cohort, validated local surveillance pathway, implementation-capacity assessment, official reimbursement decision, cost comparison, national guideline update, or India-specific outcome was reported or verified.",
    cost: "Not applicable as a medicine price. The strategy shifts resource use toward repeated MRI, endoscopy, examination, multidisciplinary review, and possible salvage surgery; no India-specific surveillance cost, reimbursement, procurement, or cost-effectiveness result was reported.",
    nextMilestone: "Prospective protocolized validation, standardized complete-response and surveillance criteria, mature oncologic and salvage outcomes paired with QOL, diverse health-system implementation data, guideline updates, and India-specific feasibility and cost studies.",
    verification: "Verified from the 15 October 2026 JAMA Network Open article and cross-checked against registered parent trials NCT02363374 and NCT03561142. The article explicitly labels the analysis unplanned and post hoc.",
    source: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2855353",
    secondarySource: "https://clinicaltrials.gov/study/NCT02363374"
  },
  {
    id: "neoadjuvant-sabr-rcc-ivc-thrombus-2026",
    title: "Neoadjuvant SABR before RCC vena-cava thrombectomy",
    short: "RCC IVC-thrombus SABR Phase II",
    category: "Radiotherapy / surgery pathway",
    status: "conference",
    statusLabel: "Peer-reviewed single-center Phase II; feasibility and exploratory RFS signal",
    geography: "United States; single-center academic trial",
    date: "15 October 2026",
    cancer: "Renal cell carcinoma with Mayo level II-IV inferior vena cava tumor thrombus",
    issue: "JAMA Oncology reported a prospective Phase II study of stereotactic ablative radiotherapy to inferior vena cava tumor thrombus before radical nephrectomy and thrombectomy. The study met a permissive historical-control screening criterion but remains nonrandomized and exploratory.",
    organization: "University of Texas Southwestern Medical Center investigators",
    population: "Twenty-three adults received neoadjuvant SABR; 22 underwent definitive surgery and 21 entered the primary recurrence-free-survival analysis. Nineteen had clear-cell RCC, all analyzed tumors were grade 3 or 4, and three patients had metastatic disease at enrollment.",
    comparator: "No concurrent control. One-year RFS was screened against a prespecified 55.7% historical surgery-alone benchmark using a two-sided alpha of 0.20.",
    endpoint: "Primary endpoint was one-year recurrence-free survival. Secondary endpoints included 90-day perioperative morbidity and mortality, adverse events, pulmonary embolism, overall and cancer-specific survival; Ki-67 and tumor-informed ctDNA analyses were exploratory.",
    effect: "One-year RFS was 71.4% (80% CI 56.6-82.0; 95% CI 47.2-86.0; screening p=0.09) versus the historical 55.7% benchmark. One-year OS and cancer-specific survival were each 95.2% (95% CI 70.7-99.3). No 90-day perioperative death, pulmonary embolism, or grade 4/5 radiation-attributed toxicity occurred, but 57% had grade 3 or higher perioperative adverse events and distant recurrence remained common.",
    whyMatters: "IVC tumor thrombus creates major surgical risk and frequent systemic relapse. Demonstrating that focused preoperative radiation can be delivered without delaying thrombectomy supports further multimodality research in a rare, high-risk population with no established neoadjuvant local therapy.",
    whoAffected: "Patients with RCC and level II-IV IVC thrombus; urologic and vascular surgeons; radiation and medical oncologists; anesthesiology and critical-care teams; thrombosis specialists; and referral centers performing complex thrombectomy.",
    decisionImpact: "Supports referral-center trials and larger comparative study, not routine preoperative SABR. The result does not prove improved RFS or survival over surgery, establish an optimal dose, or replace systemic-risk management and standard multidisciplinary surgical planning.",
    evidenceStrength: "Low-to-moderate: prospective peer-reviewed Phase II feasibility data with long follow-up, but only 23 treated patients, one center, no randomized control, heterogeneous metastatic status, a permissive alpha, and wide confidence intervals that include the historical benchmark.",
    limitations: "Small single-center nonrandomized study; only 21 patients in the primary analysis; three metastatic safety-lead-in patients; historical-control comparison vulnerable to selection and era effects; 95% RFS CI crossed the benchmark; 57% had grade 3 or higher perioperative events; recurrence was predominantly distant; biomarker analyses had very small denominators.",
    indiaImpact: "The approach would require high-volume thrombectomy surgery, SABR planning, advanced imaging, and coordinated referral. No Indian site or subgroup, CDSCO or radiation-guideline action, official India pathway, reimbursement decision, procedure price, procurement milestone, or local outcome was reported or verified.",
    cost: "Not applicable as a drug price. The pathway adds preoperative SABR, imaging, planning, complex nephrectomy/thrombectomy, and intensive perioperative care; no official course cost, India tariff, reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "Multicenter randomized or well-controlled comparative study, standardized staging and SABR dosing, mature distant-recurrence and survival results, integration with adjuvant systemic therapy, patient-reported outcomes, and referral-network feasibility in diverse health systems.",
    verification: "Verified from the 15 October 2026 JAMA Oncology article and cross-checked against ClinicalTrials.gov NCT02473536. The authors characterize the RFS result as preliminary and hypothesis-generating.",
    source: "https://jamanetwork.com/journals/jamaoncology/fullarticle/2855337",
    secondarySource: "https://clinicaltrials.gov/study/NCT02473536"
  },
  {
    id: "who-asco-global-quality-partnership-2026",
    title: "WHO-ASCO global cancer-care quality partnership",
    short: "WHO-ASCO quality partnership",
    category: "Care delivery / workforce / trial access",
    status: "systems",
    statusLabel: "Formal collaboration agreement; implementation outcomes pending",
    geography: "Global, with emphasis on WHO Member States and resource-constrained settings",
    date: "15 October 2026",
    cancer: "Pan-cancer health systems and quality of care",
    issue: "WHO and ASCO announced a formal collaboration agreement focused on three areas: strengthening core oncology-workforce competencies, improving access to cancer clinical trials and aligning research with national burdens, and improving facility-level quality, accessibility, and accountability in cancer care.",
    organization: "World Health Organization and American Society of Clinical Oncology",
    population: "Cancer patients, oncology professionals, facilities, researchers, and health ministries in participating WHO Member States. Specific countries, facilities, beneficiary counts, timelines, budgets, and implementation targets were not reported in the announcement.",
    comparator: "Not applicable. This is a global implementation partnership rather than a comparative clinical study or regulatory action.",
    endpoint: "Planned outputs include context-adapted virtual and in-person workforce training, national stakeholder forums and research-capacity training for clinical-trial access, and country-level quality-care programs drawing on WHO national-cancer-program support and ASCO certification and training capabilities.",
    effect: "No implemented program, facility certification, trial-opening count, workforce outcome, access change, survival effect, budget, country list, or India-specific milestone was reported. The current evidence is the signed agreement and its defined workstreams, not demonstrated patient benefit.",
    whyMatters: "Workforce capability, trial access, and measurable facility quality are major constraints on cancer outcomes, especially in lower-resource systems. The agreement links WHO's government and health-system reach with ASCO's clinical education and quality programs and could create reusable implementation pathways rather than isolated training events.",
    whoAffected: "Patients and cancer-care teams in participating countries; ministries of health; oncology training programs; trial networks; facility leaders; quality-assurance bodies; and funders supporting national cancer control.",
    decisionImpact: "The agreement supports planning and future country engagement but does not yet justify assuming improved access, certified quality, additional trials, or better outcomes. Dashboard follow-up should track named countries, funded programs, measurable targets, deliveries, and independent outcome reporting.",
    evidenceStrength: "High confidence that the agreement and three workstreams are official, based on WHO's announcement and ASCO's collaboration listing. Evidence for implementation effectiveness is not yet available.",
    limitations: "No public implementation plan, budget, governance metrics, participating-country list, India commitment, delivery schedule, baseline, target, independent evaluation framework, trial-access count, facility-quality result, or patient outcome. The announcement's global cancer-burden statements do not establish that the partnership has already changed care.",
    indiaImpact: "India could be relevant through WHO Member State engagement, ASCO programs, and the National Cancer Grid relationship, but no India participation, funding, site, training cohort, quality-certification program, trial-access initiative, ministry action, or delivery date was announced or verified.",
    cost: "Not applicable as a treatment price. Partnership funding, country implementation budgets, participant costs, procurement, and cost-effectiveness were not reported.",
    nextMilestone: "Publication of a joint implementation plan; named Member States and facilities; funded training and trial-access programs; measurable quality indicators; India participation if announced; and independent reporting of workforce, access, quality, and patient outcomes.",
    verification: "Verified from WHO's official 15 October 2026 departmental update and cross-checked against ASCO's official Global Collaborations page. Exact publication time, country participation, and implementation metrics were not reported.",
    source: "https://www.who.int/singapore/news/detail-global/15-10-2026-who-formalize-partnership-with-the-largest-organization-for-physicians-and-oncology-professionals",
    secondarySource: "https://www.asco.org/news-initiatives/current-initiatives/global-impact/collaborations"
  },
  {
    id: "zz-first-talazoparib-enzalutamide-mhnpc-2026",
    title: "ZZ-FIRST talazoparib plus enzalutamide in high-volume mHNPC",
    short: "ZZ-FIRST randomized Phase II",
    category: "Investigational therapy / neutral randomized signal",
    status: "negative",
    statusLabel: "Peer-reviewed randomized Phase II; no clear added clinical benefit and higher toxicity",
    geography: "Spain and United States; eight-center investigator-initiated trial",
    date: "14 October 2026",
    cancer: "High-volume metastatic hormone-naive prostate cancer",
    issue: "Nature Medicine published the 54-patient ZZ-FIRST randomized Phase II trial of talazoparib plus enzalutamide and androgen-deprivation therapy versus enzalutamide and androgen-deprivation therapy. The combination met a single-arm prespecified PSA-response threshold but did not show a statistically significant advantage over the randomized control for the primary PSA comparison or radiographic PFS, while substantially increasing severe toxicity.",
    organization: "Vall d'Hebron Institute of Oncology and collaborating Spanish and US centers; investigator-initiated study",
    population: "Fifty-four men with previously untreated high-volume metastatic hormone-naive prostate cancer received two cycles of enzalutamide lead-in and were randomized 2:1: 37 to talazoparib plus enzalutamide and ADT and 17 to enzalutamide and ADT. The biomarker-unselected population included very small HRR-mutated subgroups.",
    comparator: "Talazoparib 0.5 mg daily plus enzalutamide 160 mg daily and ADT versus enzalutamide 160 mg daily and ADT after a common two-cycle enzalutamide lead-in.",
    endpoint: "Primary endpoint was confirmed PSA below 0.2 ng/mL at 12 months in the combination arm against a prespecified 40% efficacy threshold. Between-arm comparisons, radiographic PFS, PSA-PFS, time to castration resistance, overall survival, and safety were secondary or exploratory.",
    effect: "Twelve-month PSA response was 73.0% (27/37; 95% CI 55.9-86.2) with the combination versus 64.7% (11/17; 95% CI 38.3-85.8) with control; the post hoc between-arm p value was 0.54. Median rPFS was 45.3 versus 31.1 months, stratified HR 0.64 (95% CI 0.28-1.42; p=0.2652). Median OS was not reached in either arm, HR 1.04 (95% CI 0.42-2.56; p=0.93). Grade 3 or higher adverse events occurred in 68% versus 35%, with anemia in 41% on the combination; two fatal therapy-emergent myeloid neoplasms occurred in the combination arm in patients with underlying genomic susceptibility.",
    whyMatters: "The trial tests whether PARP inhibition adds value before castration resistance in a biomarker-unselected, high-volume population. Its randomized results caution against interpreting a single-arm PSA threshold as proof of comparative benefit and expose a substantial hematologic toxicity trade-off.",
    whoAffected: "Men with high-volume metastatic hormone-naive prostate cancer; genitourinary oncologists; genetics and molecular-tumor-board teams; trial investigators; regulators; and guideline panels evaluating earlier PARP-inhibitor use.",
    decisionImpact: "The regimen remains investigational for this biomarker-unselected high-volume population and the study does not support routine use. FDA's separate 26 October 2026 approval applies to HRR-mutated mAPMN/S disease based on the 599-patient TALAPRO-3 Phase III trial and does not validate ZZ-FIRST's broader population. Larger randomized trials with prespecified comparative endpoints, biomarker-stratified power, mature survival, and careful myeloid-risk assessment are needed.",
    evidenceStrength: "Moderate: peer-reviewed randomized prospective study with long follow-up and translational sampling, but very small and imbalanced 2:1 allocation, a primary endpoint tested against a historical threshold rather than powered between-arm superiority, and underpowered survival and biomarker analyses.",
    limitations: "Only 54 participants and 17 controls; open-label Phase II design; post hoc or exploratory between-arm comparisons; wide confidence intervals; very small HRR-mutated subgroups; no demonstrated OS benefit; increased severe toxicity; and two fatal myeloid neoplasms whose individual susceptibility does not eliminate concern about treatment burden.",
    indiaImpact: "No Indian site or subgroup, CDSCO authorization for this setting, official India regimen price, reimbursement decision, procurement action, genomic-testing pathway, or announced India launch was reported or verified. Enzalutamide and talazoparib component availability does not make the combination approved for this use.",
    cost: "Two branded oral agents plus ongoing ADT and monitoring; no official regimen cost, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified for this investigational setting.",
    nextMilestone: "Larger adequately powered randomized evidence in biomarker-unselected disease; mature OS; prespecified HRR and BRCA interaction analyses; longer myeloid-toxicity follow-up; quality-of-life reporting; and guideline interpretation distinguishing ZZ-FIRST from the HRR-selected TALAPRO-3 approval.",
    verification: "Verified from the 14 October 2026 peer-reviewed Nature Medicine article and NCT04332744. Reconciled on 28 October against FDA's distinct TALAPRO-3 approval; all ZZ-FIRST comparative interpretations retain the authors' conclusion that clear added clinical benefit was not established.",
    source: "https://www.nature.com/articles/s41591-026-04671-5",
    secondarySource: "https://clinicaltrials.gov/study/NCT04332744"
  },
  {
    id: "camrelizumab-induction-consolidation-ls-sclc-2026",
    title: "Camrelizumab induction-consolidation around CRT in limited-stage SCLC",
    short: "Camrelizumab LS-SCLC Phase II",
    category: "Investigational therapy / early randomized signal",
    status: "conference",
    statusLabel: "Peer-reviewed randomized Phase II; under-enrolled single-center signal",
    geography: "China; Shanghai Pulmonary Hospital",
    date: "14 October 2026",
    cancer: "Previously untreated limited-stage small-cell lung cancer",
    issue: "A peer-reviewed randomized Phase II trial reported improved PFS and OS with induction camrelizumab plus platinum-etoposide, followed by concurrent chemoradiotherapy and camrelizumab consolidation, versus induction chemotherapy and chemoradiotherapy alone. The trial enrolled 41 of a planned 112 patients and is hypothesis-generating rather than practice-changing.",
    organization: "Shanghai Pulmonary Hospital and collaborating investigators",
    population: "Forty-one adults with untreated limited-stage SCLC and ECOG performance status 0-1 were randomized 1:1; 21 entered the camrelizumab strategy and 20 the control arm, with 40 evaluable for efficacy and safety. Most participants were men and current or former smokers.",
    comparator: "Two cycles of camrelizumab plus platinum-etoposide, then concurrent chemoradiotherapy and up to 12 months of camrelizumab consolidation, versus induction platinum-etoposide followed by the same concurrent chemoradiotherapy without immunotherapy.",
    endpoint: "Primary endpoint was one-year progression-free survival. Secondary endpoints included objective response, PFS, overall survival, and safety.",
    effect: "One-year PFS was 65.5% versus 47.4% and two-year PFS was 45.9% versus 10.5%; PFS HR 0.44 (p=0.029). ORR was 100% versus 83.3%. Median OS was not reached versus 23.9 months, HR 0.31 (95% CI 0.10-0.94; p=0.042), with two-year OS 79.6% (95% CI 53.9-91.9) versus 40.9% (95% CI 19.1-61.8). Grade 3 or higher immune-related adverse events occurred in 4.8% of the camrelizumab group; a complete comparative severe-toxicity summary should be interpreted from the full report.",
    whyMatters: "Limited-stage SCLC frequently relapses after definitive chemoradiotherapy. The study provides an early randomized signal for integrating immunotherapy before and after radiation, but it does not establish the optimal sequence or superiority to current consolidation-immunotherapy pathways.",
    whoAffected: "Adults with fit, untreated limited-stage SCLC; thoracic oncologists; radiation oncologists; multidisciplinary lung-cancer teams; clinical-trial groups; regulators; and guideline panels.",
    decisionImpact: "Supports larger multicenter confirmation and sequencing research, not routine substitution for established chemoradiotherapy and approved consolidation approaches. Cross-trial comparison with durvalumab-era evidence is inappropriate.",
    evidenceStrength: "Moderate-to-low for changing practice: peer-reviewed randomized evidence with clinically meaningful PFS and OS signals, but only 41 randomized patients, one center, early closure or under-enrollment relative to the planned 112, wide confidence intervals, and potential imbalance in stage and prophylactic cranial irradiation.",
    limitations: "Single-center, open-label, small sample; enrolled 41 of 112 planned; one control participant withdrew before treatment; stage IIIC disease was numerically more common in control; PCI use differed (61.9% vs 47.4%); subgroup findings were exploratory; no statistically significant stage-stratified benefit; and the control does not answer comparative effectiveness against all current consolidation-immunotherapy options.",
    indiaImpact: "No Indian site or subgroup, CDSCO authorization for this regimen, official India price, reimbursement decision, procurement action, radiotherapy implementation assessment, or announced India launch was reported or verified. Camrelizumab availability in other contexts does not establish approval here.",
    cost: "Investigational multi-modality regimen requiring induction immunotherapy, concurrent chemoradiotherapy, possible PCI, and up to 12 months of consolidation. No official course cost, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "Adequately powered multicenter randomized confirmation; comparison with current consolidation standards; mature PFS and OS; complete toxicity and quality-of-life reporting; radiation and PCI subgroup analyses; and regulatory or guideline review.",
    verification: "Verified from the 14 October 2026 peer-reviewed Signal Transduction and Targeted Therapy article and cross-checked against the registered trial identifier ChiCTR2000032275 and the prior conference abstract. The dashboard follows the full publication and labels the study as under-enrolled and hypothesis-generating.",
    source: "https://www.nature.com/articles/s41392-026-02984-y",
    secondarySource: "https://trialsearch.who.int/Trial2.aspx?TrialID=ChiCTR2000032275"
  },
  {
    id: "ahead-merit-bnt113-hpv16-hnscc-pfs-negative-2026",
    title: "AHEAD-MERIT BNT113 plus pembrolizumab PFS miss",
    short: "AHEAD-MERIT BNT113 negative PFS",
    category: "Investigational therapy / negative Phase III topline",
    status: "negative",
    statusLabel: "Sponsor topline; PFS endpoint not met and OS follow-up continues",
    geography: "Global multicenter trial; BioNTech-sponsored",
    date: "13 October 2026",
    cancer: "First-line unresectable recurrent or metastatic HPV16-positive, PD-L1-positive head and neck squamous cell carcinoma",
    issue: "BioNTech reported the first topline Phase III result from AHEAD-MERIT. Adding the investigational HPV16 E6/E7 mRNA immunotherapy BNT113 to pembrolizumab did not produce a statistically significant progression-free-survival improvement over pembrolizumab alone. The independent monitoring committee recommended continuing the trial for the second dual primary endpoint of overall survival.",
    organization: "BioNTech SE; AHEAD-MERIT investigators and Independent Data Monitoring Committee",
    population: "Adults with unresectable recurrent or metastatic HPV16-positive HNSCC expressing PD-L1 with a combined positive score of at least 1. The randomized pivotal part compares first-line BNT113 plus pembrolizumab with pembrolizumab alone; the exact number included in this PFS analysis and baseline characteristics were not reported in the topline disclosure.",
    comparator: "BNT113 plus pembrolizumab versus pembrolizumab monotherapy, administered for up to approximately 24 months in the randomized open-label pivotal part of the Phase II/III trial.",
    endpoint: "Dual primary endpoints are progression-free survival and overall survival. Secondary endpoints include safety, objective response rate, and duration of response. The PFS endpoint was analyzed first; OS follow-up is continuing under the prespecified statistical plan.",
    effect: "The BNT113-pembrolizumab combination did not demonstrate a statistically significant PFS improvement versus pembrolizumab alone. The sponsor did not report a hazard ratio, confidence interval, p value, median or landmark PFS, response results, follow-up duration, subgroup estimates, treatment exposure, or numerical safety data. Overall survival has not yet been reported.",
    whyMatters: "This is a pivotal negative efficacy signal for an off-the-shelf HPV16-targeted mRNA cancer immunotherapy in a biomarker-selected population. It prevents immune-response or early-phase activity from being mistaken for proven clinical benefit and keeps pembrolizumab-based standard care unchanged while OS matures.",
    whoAffected: "People with first-line unresectable recurrent or metastatic HPV16-positive, PD-L1-positive HNSCC; head-and-neck oncologists; HPV-testing and pathology teams; mRNA cancer-immunotherapy developers; trial investigators; regulators; and payers evaluating future evidence packages.",
    decisionImpact: "BNT113 remains investigational and should not be used or represented as improving PFS. The result supports continued protocol follow-up and review of the eventual OS, safety, quality-of-life, and subgroup data, not routine adoption. A statistically significant OS result could still satisfy the trial's prespecified definition of a positive outcome.",
    evidenceStrength: "High confidence that the randomized pivotal trial missed its PFS endpoint because the official sponsor disclosed the result and the registered trial design confirms the active comparator and dual endpoints. Clinical interpretation remains incomplete because all numerical efficacy, safety, follow-up, and analysis-population details are undisclosed and the result is not peer reviewed.",
    limitations: "Press-release-only topline disclosure; open-label design; exact analyzed sample and baseline balance not reported; no hazard ratio, confidence interval, absolute PFS, response, safety, quality-of-life, subgroup, or treatment-exposure data; OS remains blinded and immature; no peer-reviewed report or complete conference presentation; and no basis for cross-trial comparison with other HPV-directed or checkpoint-inhibitor regimens.",
    indiaImpact: "No CDSCO authorization, India-specific filing, Indian site or subgroup result, official India price, reimbursement decision, procurement action, HPV16-testing pathway, or announced India launch was verified. The 13 October CDSCO daily dispatch listed firm-level biological and vaccine letters without product, indication, approval, price, or access details, so no India action was inferred.",
    cost: "Not applicable commercially because BNT113 is investigational. No official regimen price, manufacturing or delivery cost, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Prespecified overall-survival analysis; complete numerical PFS and safety disclosure; medical-meeting presentation or peer-reviewed publication; quality-of-life and subgroup results; and any subsequent regulator or guideline action. No regulatory submission or action date has been announced.",
    verification: "Verified from BioNTech's 13 October 2026 official topline release and cross-checked against the official BioNTech trial page and ClinicalTrials.gov identifier NCT04534205 for the Phase II/III design, biomarker-selected population, comparator, and dual primary endpoints. Undisclosed results are recorded as not reported rather than estimated.",
    source: "https://www.biontech.com/us/en/home/mediaroom/news/press-releases/2026/10/BioNTech-Provides-Update-on-Phase-2-3-Clinical-Trial-for-mRNA-Cancer-Immunotherapy-Candidate-BNT113-in-Metastatic-HPV16-positive-Head-and-Neck-Cancer.html",
    secondarySource: "https://clinicaltrials.biontech.com/trials/BNT113-01"
  },
  {
    id: "cancer-cachexia-multimodal-atlas-2026",
    title: "Multimodal cancer-cachexia risk atlas",
    short: "Cancer cachexia atlas",
    category: "Supportive care / data infrastructure",
    status: "systems",
    statusLabel: "Peer-reviewed observational atlas; model not ready for clinical deployment",
    geography: "United States; MSK discovery cohort and Dana-Farber external replication cohort",
    date: "12 October 2026",
    cancer: "Pan-cancer supportive care; risk models reported for lung, prostate, and colorectal cancer",
    issue: "Nature Medicine published an episode-resolved analysis linking routine longitudinal weight, serology, radiographic progression, and tumor-genomic data to cancer-cachexia timing and risk. The study proposes a reusable framework for identifying clinically meaningful weight-loss episodes and for researching earlier supportive-care intervention, but it does not validate a treatment or a deployable clinical decision tool.",
    organization: "Memorial Sloan Kettering Cancer Center; Dana-Farber Cancer Institute; Rutgers Cancer Institute; Weill Cornell Medicine; Ludwig Institute for Cancer Research",
    population: "The primary retrospective analysis included 52,236 adults enrolled in the prospective MSK-IMPACT sequencing protocol, spanning 589 cancer histologies and 1,741,505 longitudinal BMI measurements. Cancer-type-stratified replication used 5,785 patients across 12 cancer types from Dana-Farber's OncoPanel cohort.",
    comparator: "No interventional treatment comparator. Analyses compared patients and time periods meeting consensus cachectic weight-loss criteria with those not meeting them, and evaluated associations across cancer types, disease progression, serology, tumor genotype, and survival.",
    endpoint: "Identification and characterization of episodes meeting consensus cachexia criteria (at least 5% weight loss within six months, or at least 2% for baseline BMI below 20 kg/m2), associations with progression and overall survival, external replication, and discrimination of exploratory models predicting an impending episode in lung, prostate, and colorectal cancer.",
    effect: "The framework identified 30,938 episodes affecting 46.63% of patients; 22.56% of affected patients experienced more than one episode. In univariate analysis, ever experiencing an episode was associated with inferior pan-cancer overall survival, HR 3.02 (p<0.000001), but this is an association rather than a causal treatment effect. Exploratory model C-indices were 0.648 (95% CI 0.635-0.661) for lung adenocarcinoma, 0.670 (95% CI 0.653-0.691) for prostate cancer, and 0.639 (95% CI 0.628-0.650) for colorectal cancer.",
    whyMatters: "Cachexia can limit treatment tolerance, quality of life, and survival yet is often recognized late. The study shows that routinely collected weight and laboratory data can identify dynamic episodes at health-system scale and may support earlier supportive-care research without requiring a new assay.",
    whoAffected: "Adults receiving cancer care, especially those with gastrointestinal and other high-cachexia-risk cancers; oncology, nutrition, palliative-care, rehabilitation, nursing, informatics, and clinical-trial teams; and health systems able to use longitudinal weight and laboratory data.",
    decisionImpact: "Supports systematic longitudinal weight surveillance and prospective evaluation of earlier nutrition, symptom, rehabilitation, or cachexia-directed pathways. It does not justify genotype-based treatment selection, automated alerts, or a new therapy outside prospective validation and intervention studies.",
    evidenceStrength: "Moderate for descriptive and prognostic association: large peer-reviewed clinicogenomic cohort with longitudinal measurements, cancer-type analyses, reproducible code, and external institutional replication. Low for changing treatment because the study was observational, the survival analyses cannot establish causality, and predictive discrimination was only modest.",
    limitations: "Retrospective analysis of two US tertiary cancer centers with sequencing-selected populations; weight loss can reflect progression, treatment, fluid shifts, nutrition, comorbidity, or other causes; no randomized supportive-care intervention; no evidence that acting on the models improves symptoms, treatment completion, quality of life, or survival; modest C-indices; and no prospective implementation, calibration, alert-threshold, fairness, workflow, or cost-effectiveness validation.",
    indiaImpact: "Potentially relevant because serial weight and common laboratory values are comparatively low-cost inputs, but no Indian cohort, local calibration, digital implementation study, treatment pathway, reimbursement decision, procurement action, or India-specific outcome benefit was reported or verified.",
    cost: "Not applicable as a commercial therapy. The study repurposed routine clinical data, but implementation cost, staff burden, software cost, reimbursement, procurement, and cost-effectiveness were not reported or verified.",
    nextMilestone: "Prospective multisystem validation, including Indian and other LMIC cohorts; prespecified calibration and fairness testing; pragmatic trials of alert-triggered supportive-care pathways; patient-reported and treatment-completion outcomes; and evidence that intervention on predicted risk improves clinically meaningful outcomes.",
    verification: "Verified from the 12 October 2026 peer-reviewed Nature Medicine article and cross-checked against Memorial Sloan Kettering's same-day institutional summary and the public analysis-code repository. The earlier preprint used a larger preliminary cohort, so dashboard counts and estimates follow the peer-reviewed version of record.",
    source: "https://www.nature.com/articles/s41591-026-04689-9",
    secondarySource: "https://www.mskcc.org/news/insights-about-cachexia-one-of-cancers-most-common-complications-hiding-in-routine-patient-data"
  },
  {
    id: "ifinatamab-deruxtecan-sclc-bla-withdrawal-2026",
    title: "Ifinatamab deruxtecan SCLC accelerated-approval BLA withdrawal",
    short: "I-DXd SCLC filing withdrawal",
    category: "Regulatory withdrawal / negative filing outcome",
    status: "negative",
    statusLabel: "US BLA voluntarily withdrawn after FDA feedback",
    geography: "United States filing; global Phase II and Phase III development",
    date: "25 September 2026",
    cancer: "Previously treated extensive-stage small cell lung cancer",
    issue: "Daiichi Sankyo and Merck voluntarily withdrew the US biologics license application seeking accelerated approval for ifinatamab deruxtecan after FDA discussions concluded that the supporting data, including IDeate-Lung01, did not satisfy the requirements for the proposed indication. The withdrawal resolved the former 10 October 2026 PDUFA milestone without an FDA approval decision.",
    organization: "Daiichi Sankyo and Merck / MSD; US Food and Drug Administration",
    population: "IDeate-Lung01 enrolled 187 patients with extensive-stage SCLC previously treated with at least one platinum-based line and no more than three prior lines across Asia, Europe, and North America. The peer-reviewed analysis included 183 treated patients; 137 received the selected 12 mg/kg dose.",
    comparator: "No concurrent standard-care efficacy comparator. Phase II dose optimization randomized 8 mg/kg versus 12 mg/kg before expansion at 12 mg/kg every three weeks. The ongoing IDeate-Lung02 Phase III trial compares 12 mg/kg I-DXd with physician's-choice amrubicin, lurbinectedin, or topotecan after one prior platinum-based line.",
    endpoint: "IDeate-Lung01's primary endpoint was blinded-independent-review objective response rate. The ongoing IDeate-Lung02 randomized Phase III trial has dual primary endpoints of objective response rate and overall survival.",
    effect: "In the peer-reviewed 12 mg/kg Phase II cohort (n=137), confirmed ORR was 48.2% (95% CI 39.6-56.9), median response duration 5.3 months (95% CI 4.0-6.5), and median PFS 4.9 months (95% CI 4.2-5.5); the nine-month OS estimate was 59.1%. Grade 3 or higher treatment-related adverse events occurred in 36.5%, treatment-related discontinuation in 9.5%, treatment-related death in 4.4%, and adjudicated treatment-related ILD in 12.4% (grade 3 or higher, 4.4%). Despite the response signal, FDA feedback was that the dataset did not meet accelerated-approval requirements.",
    whyMatters: "The withdrawal prevents a single-arm response signal from being mistaken for an approved B7-H3-directed option in relapsed SCLC. It leaves a substantial post-platinum treatment gap and shifts the evidence threshold to randomized comparative benefit and survival.",
    whoAffected: "Adults with relapsed extensive-stage SCLC after platinum therapy, thoracic oncologists, trial investigators, regulators, payers, and B7-H3 ADC development programs in the United States and other markets considering the same evidence package.",
    decisionImpact: "Ifinatamab deruxtecan remains investigational and should not be represented as FDA approved or commercially available for SCLC. Treatment access should remain within clinical trials where available; any future US filing is expected to depend on IDeate-Lung02 or other adequate evidence.",
    evidenceStrength: "High confidence for the filing withdrawal and its stated regulatory rationale from the joint sponsor release; moderate evidence for antitumor activity from a peer-reviewed multicenter Phase II study without a standard-care control; comparative clinical benefit remains unproven pending Phase III.",
    limitations: "The FDA did not publish a complete response letter or detailed review memorandum, so the full regulatory deficiencies are not public. IDeate-Lung01 had no concurrent standard-care efficacy comparator, enrolled a selected population, and used response rate rather than survival as its primary endpoint. Cross-trial comparisons with chemotherapy are not reliable.",
    indiaImpact: "No CDSCO authorization, India filing, India launch, official India price, reimbursement decision, procurement action, or announced India availability was verified. India participation in the cited Phase II analysis was not separately reported in the sources reviewed.",
    cost: "Not applicable commercially because the product is investigational and the US application was withdrawn. No official US or India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Completion and reporting of the randomized IDeate-Lung02 Phase III trial (NCT06203210), including overall survival, comparative safety, quality of life, subgroup outcomes, and any subsequent regulatory filing. No replacement FDA action date has been announced.",
    verification: "Catch-up verification completed on 11 October 2026 after the former 10 October PDUFA date. The 25 September joint Merck-Daiichi Sankyo release was cross-checked against the peer-reviewed IDeate-Lung01 report and ClinicalTrials.gov records NCT05280470 and NCT06203210. No same-window FDA approval or replacement filing was identified.",
    source: "https://www.merck.com/news/ifinatamab-deruxtecan-biologics-license-application-for-certain-patients-with-previously-treated-extensive-stage-small-cell-lung-cancer-voluntarily-withdrawn/",
    secondarySource: "https://ascopubs.org/doi/10.1200/JCO-25-02142"
  },
  {
    id: "nrg-br002-oligometastatic-breast-2026",
    title: "NRG-BR002 metastasis-directed ablation in oligometastatic breast cancer",
    short: "NRG-BR002 randomized Phase II",
    category: "Negative randomized local-therapy evidence",
    status: "negative",
    statusLabel: "Peer-reviewed randomized Phase II; no PFS or OS benefit",
    geography: "United States and Canada; NRG Oncology multicenter trial",
    date: "7 October 2026",
    cancer: "Oligometastatic breast cancer with four or fewer extracranial metastases",
    issue: "Journal of Clinical Oncology published the randomized Phase II portion of NRG-BR002, evaluating whether stereotactic body radiotherapy or surgical ablation of all known metastases improves outcomes when added to first-line systemic therapy for oligometastatic breast cancer.",
    organization: "NRG Oncology; National Cancer Institute; US and Canadian investigators",
    population: "The trial enrolled 129 patients and included 125 eligible patients. Median age was 54 years; 79% had hormone receptor-positive, HER2-negative disease, 60% had a solitary metastasis, 50% had bone involvement, and 37% had bone-only disease. Participants had controlled primary disease, four or fewer extracranial metastases, and no progression during up to 12 months of first-line systemic therapy.",
    comparator: "First-line systemic therapy alone versus the same systemic therapy plus ablation of all visible metastases. Metastasis-directed treatment used stereotactic body radiotherapy in 93% and surgery in the remainder.",
    endpoint: "The Phase II primary endpoint was progression-free survival; overall survival and toxicity were secondary endpoints. The trial required a prespecified PFS signal to proceed to Phase III.",
    effect: "At 29.9 months median follow-up, median PFS was 23.0 months with systemic therapy alone versus 19.5 months with ablation, HR 0.92 (70% CI 0.71-1.17; 95% CI 0.57-1.47), one-sided p=0.36. OS did not differ, HR 1.07 (95% CI 0.60-1.89), one-sided p=0.41. The efficacy threshold was not met, so the trial did not proceed to Phase III. No grade 5 toxicities occurred.",
    whyMatters: "Metastasis-directed ablation is increasingly used for oligometastatic disease despite limited breast-cancer-specific randomized evidence. This result argues against routine comprehensive ablation for otherwise unselected oligometastatic breast cancer when patients are already receiving effective systemic therapy.",
    whoAffected: "People with newly diagnosed or recurrent oligometastatic breast cancer, breast oncologists, radiation oncologists, surgeons, multidisciplinary tumor boards, payers, and clinical-trial groups in settings where ablative local treatment is being considered.",
    decisionImpact: "Supports reserving SBRT or surgery for palliation, local control, or clinical trials rather than expecting a PFS or OS gain from routine ablation of every metastasis. The exploratory low or absent circulating-tumor-cell subgroup is hypothesis generating and should not select treatment without prospective validation.",
    evidenceStrength: "Moderate-to-high cautionary evidence: peer-reviewed randomized multicenter Phase II evidence with a concurrent control and survival endpoints, but a 125-patient selected population, wide confidence intervals, underrepresentation of HER2-positive and triple-negative disease, and no Phase III continuation.",
    limitations: "The trial was powered as a randomized Phase II screening study rather than a definitive Phase III test; systemic therapy before and after enrollment was not protocol standardized; most participants had hormone receptor-positive, HER2-negative disease; molecular subgroups and metastatic sites were small; imaging and local-therapy techniques evolved during the enrollment period; and the circulating-tumor-cell analysis was exploratory.",
    indiaImpact: "SBRT and metastasis-directed surgery are available in India, but no India trial cohort, India-specific effectiveness analysis, official procedure bundle price, reimbursement decision, procurement action, or national implementation guidance tied to NRG-BR002 was verified.",
    cost: "Not reported. No official procedure cost, total-care cost, India price, reimbursement decision, procurement figure, or cost-effectiveness analysis was reported or verified.",
    nextMilestone: "Prospective biomarker-selected trials, longer follow-up, disease-subtype-specific randomized evidence, quality-of-life and symptom-control analyses, cost-effectiveness studies, and guideline reassessment of routine metastasis-directed ablation.",
    verification: "Verified from the 7 October 2026 peer-reviewed Journal of Clinical Oncology report and cross-checked against ClinicalTrials.gov NCT02364557. The negative PFS and OS findings are treated as practice-relevant evidence; the exploratory circulating-tumor-cell subgroup is not presented as validated.",
    source: "https://ascopubs.org/doi/10.1200/JCO-26-00201",
    secondarySource: "https://clinicaltrials.gov/study/NCT02364557"
  },
  {
    id: "olaparib-tremelimumab-brca-ovarian-2026",
    title: "Olaparib plus tremelimumab in recurrent germline BRCA ovarian cancer",
    short: "Olaparib-tremelimumab Phase I/II",
    category: "Investigational therapy / negative trial",
    status: "negative",
    statusLabel: "Peer-reviewed Phase I/II; efficacy endpoint not met",
    geography: "United States; multisite single-arm study",
    date: "8 October 2026",
    cancer: "Recurrent epithelial ovarian, fallopian-tube, or primary-peritoneal cancer with a germline BRCA1 or BRCA2 mutation",
    issue: "Nature Communications published final Phase I/II results for olaparib plus the CTLA-4 inhibitor tremelimumab in recurrent germline BRCA1/2-mutated ovarian cancer. The study did not meet its prespecified efficacy endpoint and reported substantial high-grade nonhematologic toxicity.",
    organization: "University of New Mexico-led investigators; National Cancer Institute; AstraZeneca",
    population: "The study enrolled 50 women with recurrent epithelial ovarian, fallopian-tube, or primary-peritoneal cancer and a germline BRCA1 or BRCA2 mutation. The combined safety cohort included 49 participants; efficacy analyses reflect the Phase II population described in the publication.",
    comparator: "No concurrent comparator; multisite, open-label, single-arm Phase I/II study of oral olaparib plus intravenous tremelimumab.",
    endpoint: "The primary Phase II endpoint was objective response rate. Secondary outcomes included disease-control rate, progression-free survival, overall survival, and safety; post-hoc biomarker analyses explored associations with benefit.",
    effect: "Objective response rate was 32.7% (95% CI 19.5-45.8) and disease-control rate was 47.7% (95% CI 33.0-62.5). Median PFS was 3.0 months (95% CI 2.7-5.9) and median OS was 24.3 months (95% CI 14.9-30.4). The trial did not meet its prespecified efficacy endpoint, although six participants had PFS longer than 12 months. Grade 3 or 4 nonhematologic toxicity occurred in 57% of the 49-person safety cohort, and tremelimumab was discontinued in 34.7%.",
    whyMatters: "The negative result argues against assuming that preclinical PARP-CTLA-4 synergy translates into broad clinical benefit in recurrent BRCA-mutated ovarian cancer. It narrows the development case toward biomarker-selected research and makes the toxicity burden central to any future trial design.",
    whoAffected: "People with recurrent germline BRCA1/2-mutated ovarian, fallopian-tube, or primary-peritoneal cancer; gynecologic oncologists; immunotherapy and PARP-inhibitor researchers; trial groups; regulators; and biomarker-development programs.",
    decisionImpact: "Does not support routine olaparib-tremelimumab use. It supports biomarker-focused research rather than unselected expansion, while the exploratory VSTM5 and IFIT1B associations require independent prospective validation before treatment selection.",
    evidenceStrength: "Moderate cautionary evidence: peer-reviewed multisite Phase I/II results with confidence intervals and survival follow-up, but a small single-arm cohort, no active comparator, a missed prespecified efficacy endpoint, and exploratory post-hoc biomarker findings.",
    limitations: "Small nonrandomized cohort; no concurrent comparator; heterogeneous prior treatment and platinum sensitivity; response-based primary endpoint; post-hoc biomarker analyses with multiplicity and overfitting risk; no validated predictive cutoff; and no basis for cross-trial comparison. Longer survival in a small subgroup cannot establish treatment benefit.",
    indiaImpact: "No CDSCO authorization, India trial cohort, official India combination price, reimbursement decision, procurement action, biomarker pathway, or announced India launch date was verified. The combination remains investigational for this setting.",
    cost: "Not reported. No official combination-course cost, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Independent prospective validation of any predictive biomarker, randomized evidence with an appropriate comparator, complete patient-level toxicity and quality-of-life assessment, and any regulator or guideline review. No official India milestone has been announced.",
    verification: "Verified from the 8 October 2026 peer-reviewed Nature Communications publication and cross-checked against ClinicalTrials.gov NCT02571725 and the NCI trial record. The missed efficacy endpoint and high-grade toxicity are retained as decision-relevant negative evidence; exploratory biomarker associations are not presented as validated selection tools.",
    source: "https://www.nature.com/articles/s41467-026-78395-y",
    secondarySource: "https://clinicaltrials.gov/study/NCT02571725"
  },
  {
    id: "disitamab-tislelizumab-nmibc-2026",
    title: "Disitamab vedotin plus tislelizumab in unresectable ERBB2-positive NMIBC",
    short: "Disitamab-tislelizumab Phase II",
    category: "Investigational therapy / bladder preservation",
    status: "published",
    statusLabel: "Peer-reviewed single-arm Phase II",
    geography: "China; single academic hospital",
    date: "8 October 2026",
    cancer: "Transurethrally unresectable ERBB2-positive very high-risk non-muscle-invasive bladder cancer",
    issue: "JAMA Oncology published a Phase II study of disitamab vedotin plus tislelizumab as a bladder-preserving systemic regimen for patients with transurethrally unresectable ERBB2-positive very high-risk NMIBC who were ineligible for or declined radical cystectomy.",
    organization: "Tianjin Medical University investigators",
    population: "The trial screened 137 patients and treated 28 Chinese adults, median age 72 years; 26 were efficacy evaluable. Eighteen had T1 high-grade disease, eight had T1 high-grade disease with carcinoma in situ, and two had carcinoma in situ alone. Fifteen tumors were ERBB2 IHC 2+ and 13 were IHC 3+; only two patients were BCG unresponsive.",
    comparator: "No concurrent comparator; open-label, single-center Simon two-stage Phase II study. Patients received disitamab vedotin 120 mg intravenously on day 1 and tislelizumab 200 mg on day 2 every three weeks, with protocol-specified continuation for responders.",
    endpoint: "The primary endpoint was complete response of high-risk disease, defined as no high-grade tumor, T1 disease, carcinoma in situ, or progression. Duration of response, progression-free survival, overall survival, and safety were secondary or exploratory outcomes.",
    effect: "Complete response occurred in 19 of 26 efficacy-evaluable patients, 73.1% (95% CI 54.8-91.3), and in 19 of all 28 treated patients, 67.9% (95% CI 49.4-86.3). Among responders, estimated sustained response was 89.5% at 12 months and 83.5% at 24 months; median duration was not reached. Treatment-related adverse events occurred in 89.3%, grade 3 or 4 events in 14.3%, and discontinuation in 7.1%; no treatment-related deaths were reported.",
    whyMatters: "Patients with very high-risk NMIBC that cannot be completely resected may face radical cystectomy or progression risk. The study provides a peer-reviewed signal for a systemic ADC-checkpoint-inhibitor bladder-preservation strategy, but the evidence is too small and uncontrolled to establish an alternative standard.",
    whoAffected: "People with ERBB2-positive, very high-risk NMIBC who cannot undergo complete transurethral resection and are ineligible for or decline cystectomy; urologic oncologists; pathology and ERBB2-testing teams; bladder-preservation programs; regulators; and trial groups.",
    decisionImpact: "Supports multicenter randomized evaluation and trial referral, not routine use. The result should not be generalized to standard BCG-unresponsive NMIBC, because only two enrolled patients met that history and the cohort was highly selected.",
    evidenceStrength: "Moderate early evidence: peer-reviewed Phase II results with a prespecified statistical design, confidence intervals, and response durability follow-up, but only 28 treated patients at one Chinese center, no control arm, and limited survival events.",
    limitations: "Small single-center Chinese cohort; nonrandomized open-label design; no established comparator; selected ERBB2-positive population; only two BCG-unresponsive patients; complete response is not validated here as a survival surrogate; wide confidence intervals; immature event-based outcomes; and no quality-of-life, comparative cystectomy, or cost-effectiveness evidence.",
    indiaImpact: "No CDSCO authorization for this regimen or indication, India trial cohort, official India price, reimbursement decision, procurement action, ERBB2-testing pathway, or announced India launch date was verified. The regimen remains investigational.",
    cost: "Not reported. No official regimen cost, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Multicenter randomized comparison with standard bladder-preservation or cystectomy pathways, longer recurrence and progression follow-up, patient-reported outcomes, regulator and guideline review, and any official India development or access milestone.",
    verification: "Verified from the 8 October 2026 peer-reviewed JAMA Oncology publication and cross-checked against ClinicalTrials.gov NCT05495724. Response durability and survival estimates are retained with their small-sample and event-count limits; no approval, comparative superiority, or India availability is inferred.",
    source: "https://jamanetwork.com/journals/jamaoncology/fullarticle/2854915",
    secondarySource: "https://clinicaltrials.gov/study/NCT05495724"
  },
  {
    id: "epcore-dlbcl-2-epcoritamab-rchop-2026",
    title: "EPCORE DLBCL-2 epcoritamab plus R-CHOP frontline topline",
    short: "EPCORE DLBCL-2 Phase III",
    category: "Investigational therapy / bispecific antibody",
    status: "conference",
    statusLabel: "Positive Phase III sponsor topline",
    geography: "Global open-label multicenter trial",
    date: "5 October 2026",
    cancer: "Newly diagnosed diffuse large B-cell lymphoma and related large B-cell lymphomas; IPI score 2-5",
    issue: "AbbVie and Genmab reported the first planned efficacy interim analysis from the randomized Phase III EPCORE DLBCL-2 trial of fixed-duration subcutaneous epcoritamab plus R-CHOP versus R-CHOP alone in newly diagnosed large B-cell lymphoma.",
    organization: "AbbVie; Genmab; EPCORE DLBCL-2 investigators",
    population: "Adults with newly diagnosed CD20-positive large B-cell lymphoma and an International Prognostic Index score of 2-5. Eligible histologies included DLBCL not otherwise specified, high-grade B-cell lymphoma with MYC and BCL2 and/or BCL6 rearrangements, follicular lymphoma grade 3B, T-cell/histiocyte-rich large B-cell lymphoma, and EBV-positive DLBCL.",
    comparator: "Patients were randomized 2:1 to six cycles of epcoritamab plus R-CHOP followed by two cycles of epcoritamab alone, or six cycles of R-CHOP followed by two cycles of rituximab.",
    endpoint: "The primary endpoint was progression-free survival in participants with IPI 3-5. The key secondary endpoint was progression-free survival in all participants with IPI 2-5. Overall survival, event-free survival, complete metabolic response, minimal residual disease, and safety details were not reported in the topline release.",
    effect: "At the first planned efficacy interim analysis, the risk of progression or death in all participants with IPI 2-5 was reduced by 51% (HR 0.49, 95% CI 0.36-0.67; p<0.0001). In the primary IPI 3-5 population, the reported HR was 0.49 (95% CI 0.35-0.69; p<0.0001). The Independent Data Monitoring Committee recommended unblinding because of the PFS benefit. Absolute PFS rates, median follow-up, overall-survival results, response rates, quality of life, and subgroup estimates were not disclosed.",
    whyMatters: "R-CHOP has remained the frontline backbone for most newly diagnosed DLBCL. A large PFS effect from adding a CD3xCD20 bispecific could alter first-line treatment if complete efficacy, safety, survival, and implementation evidence supports regulatory approval and clinical adoption.",
    whoAffected: "People with newly diagnosed higher-risk large B-cell lymphoma, hematologists, infusion and inpatient services managing step-up dosing and immune toxicity, pathology and risk-stratification teams, regulators, payers, and treatment centers.",
    decisionImpact: "Supports regulatory discussion and close review of the full dataset, but does not support routine frontline use before authorization. The sponsor topline cannot establish an overall-survival benefit, define the net toxicity burden, or justify cross-trial superiority claims.",
    evidenceStrength: "High-potential but incomplete evidence: a global randomized Phase III trial met its primary and key secondary PFS endpoints at a prespecified interim analysis with reported confidence intervals and p values. Evidence remains sponsor-reported, open label, not peer reviewed, and incomplete for absolute benefit, follow-up, overall survival, safety, patient-reported outcomes, and subgroups.",
    limitations: "Sponsor press release rather than a peer-reviewed publication or complete conference presentation; open-label design; no disclosed patient count in the topline release, median follow-up, absolute PFS estimates, overall-survival result, response table, subgroup analysis, quality-of-life result, treatment exposure, discontinuation rate, grade-specific adverse-event table, or detailed CRS, ICANS, infection, cytopenia, or fatal-event data. The first-line combination is investigational and should not be conflated with epcoritamab approvals in later-line lymphoma settings.",
    indiaImpact: "No CDSCO authorization, India-specific filing, Indian site or subgroup result, official India price, reimbursement decision, procurement action, local step-up-dosing pathway, or announced India launch date was verified for this first-line combination. The regimen remains investigational globally.",
    cost: "Not reported. No official combined-regimen price, treatment-course estimate, India price, reimbursement decision, procurement figure, or cost-effectiveness result was disclosed.",
    nextMilestone: "Full medical-meeting presentation or peer-reviewed report with absolute PFS, follow-up, overall survival, complete safety and subgroup data; regulatory filings and decisions; practice-guideline review; implementation and cost evidence; and any official India filing, access, or launch milestone.",
    verification: "Verified from AbbVie's 5 October 2026 official release, distributed through PR Newswire, and cross-checked against ClinicalTrials.gov NCT05578976. The sponsor described safety as generally well tolerated and consistent with the individual agents, but provided no numerical safety table; that statement is therefore retained only as a sponsor characterization.",
    source: "https://www.prnewswire.com/news-releases/abbvie-and-genmab-announce-epcoritamab-in-combination-with-r-chop-demonstrates-significant-improvement-in-progression-free-survival-versus-r-chop-in-patients-with-newly-diagnosed-diffuse-large-b-cell-lymphoma-302898795.html",
    secondarySource: "https://clinicaltrials.gov/study/NCT05578976"
  },
  {
    id: "rainfol-01-rina-s-ovarian-2026",
    title: "RAINFOL-01 rinatabart sesutecan in platinum-resistant ovarian cancer",
    short: "RAINFOL-01 Rina-S Phase 1/2",
    category: "Investigational therapy / antibody-drug conjugate",
    status: "conference",
    statusLabel: "Conference-only single-arm Phase 1/2",
    geography: "Multicenter study; results presented at IGCS 2026 in Montreal, Canada",
    date: "3 October 2026",
    cancer: "Platinum-resistant high-grade serous ovarian, primary peritoneal, or fallopian-tube cancer",
    issue: "Genmab reported late-breaking Part C results from the open-label Phase 1/2 RAINFOL-01 study of rinatabart sesutecan (Rina-S), an investigational FRalpha-targeted topoisomerase-I inhibitor antibody-drug conjugate.",
    organization: "Genmab; RAINFOL-01 investigators; International Gynecologic Cancer Society",
    population: "The Part C cohort treated 109 adults with platinum-resistant high-grade serous ovarian, primary peritoneal, or fallopian-tube cancer using Rina-S 120 mg/m2 every three weeks. Eligible patients had received one to three prior lines, or up to four when mirvetuximab was the immediately prior therapy; 53% had received three or four lines, all had received bevacizumab and a taxane, 49.5% a PARP inhibitor, and 33% mirvetuximab.",
    comparator: "No concurrent comparator; open-label single-arm Phase 1/2 cohort. The ongoing randomized Phase III RAINFOL-02 trial compares Rina-S with investigator's-choice therapy.",
    endpoint: "Confirmed objective response rate and duration of response, with progression-free survival and safety also reported in the sponsor's IGCS release.",
    effect: "Among 109 treated patients, confirmed ORR was 45.9% (95% CI 36.3-55.7), including five complete responses. Median duration of response was 12.1 months (95% CI 6.5-15.4), 51% of responders remained in response at one year, and median PFS was 9.5 months (95% CI 7.6-11.3). The sponsor reported activity across FRalpha expression levels and after prior mirvetuximab, but subgroup sizes, confidence intervals, and multiplicity details were not disclosed in the release. No overall-survival result was reported.",
    whyMatters: "Platinum-resistant ovarian cancer after bevacizumab, PARP inhibition, or mirvetuximab has limited durable options. The response duration and reported activity in low or non-expressing FRalpha tumors support randomized confirmation of a potentially broader ADC strategy.",
    whoAffected: "People with heavily pretreated platinum-resistant ovarian, primary peritoneal, or fallopian-tube cancer; gynecologic oncologists; infusion services; molecular-testing programs; regulators; payers; and clinical-trial networks.",
    decisionImpact: "Supports trial enrollment and Phase III confirmation, not routine use or cross-trial superiority claims. FRalpha-low and post-mirvetuximab findings remain exploratory until complete subgroup data and randomized evidence are available.",
    evidenceStrength: "Moderate emerging evidence: a 109-patient multicenter Phase 1/2 cohort with response durability and more than one year of median follow-up, but single arm, sponsor reported, conference only, and without peer-reviewed full results or an overall-survival comparison.",
    limitations: "No randomized comparator; sponsor media release and conference presentation rather than a peer-reviewed full report; response-based efficacy in a selected cohort; no overall-survival result; incomplete subgroup denominators and confidence intervals; no patient-reported outcomes or quality-of-life results; serious adverse events were reported only as approximately one-third; and cross-trial comparison with mirvetuximab or chemotherapy is inappropriate.",
    indiaImpact: "No Indian trial site, CDSCO authorization, official India price, reimbursement decision, procurement action, named-patient pathway, manufacturing arrangement, or announced India launch date was verified. Rina-S remains investigational globally.",
    cost: "Not reported. No official product price, treatment-course estimate, India price, reimbursement decision, procurement figure, or cost-effectiveness result was disclosed.",
    nextMilestone: "Peer-reviewed full RAINFOL-01 report with complete subgroup and safety tables, randomized Phase III RAINFOL-02 results, overall-survival and quality-of-life evidence, regulatory filings or decisions, and any official India development or access milestone.",
    verification: "Verified from Genmab's 3 October 2026 official release and cross-checked against ClinicalTrials.gov NCT05579366. Fatigue occurred in 57.8%; nausea in 67.9%, vomiting in 36.7%, anemia in 57.8%, neutropenia in 57.8%, decreased platelet count in 34.9%, and thrombocytopenia in 34.9%. Serious adverse events occurred in approximately one-third, treatment-emergent adverse events caused discontinuation in 5.5%, and the sponsor reported no ocular-toxicity, peripheral-neuropathy, interstitial-lung-disease, or stomatitis signal.",
    source: "https://ir.genmab.com/news-releases/news-release-details/genmab-announces-rinatabart-sesutecan-rina-sr-phase-2-rainfoltm",
    secondarySource: "https://clinicaltrials.gov/study/NCT05579366"
  },
  {
    id: "urare-seq-bladder-cancer-2026",
    title: "uRARE-seq urine cell-free RNA for bladder cancer",
    short: "uRARE-seq bladder test",
    category: "Diagnostics / treatment-response prediction",
    status: "published",
    statusLabel: "Peer-reviewed multicohort diagnostic study",
    geography: "United States; Stanford Medicine and VA Palo Alto-led study",
    date: "2 October 2026",
    cancer: "Localized bladder cancer; exploratory genitourinary-cancer cohorts",
    issue: "Nature Medicine published a multicohort study of urine cell-free RNA profiling with uRARE-seq for bladder-cancer detection, molecular residual disease assessment, and prediction of response to intravesical BCG or chemotherapy.",
    organization: "Stanford Medicine; VA Palo Alto Health Care System; Resero Bio; Nature Medicine",
    population: "The study analyzed 683 urine samples from 515 participants, including healthy and symptomatic non-cancer controls, localized bladder cancer, kidney cancer, prostate cancer, and longitudinal surgery, BCG, or intravesical-chemotherapy cohorts.",
    comparator: "Locked urine cfRNA models were evaluated against separate control and bladder-cancer cohorts and, in paired subsets, against urine cytology and urine tumor-DNA approaches. Treatment-response analyses compared molecular signatures and recurrence outcomes after surgery, BCG, or intravesical chemotherapy.",
    endpoint: "Diagnostic discrimination, sensitivity and specificity, grade and invasion classification, post-treatment molecular residual disease, high-grade recurrence-free survival, and exploratory prediction of treatment response.",
    effect: "In the reported training analysis, localized bladder-cancer detection reached AUC 0.97 with 95% sensitivity at 90% specificity. A locked model applied to a separate cohort of 142 cases and 140 controls showed similar performance; reported sensitivity included 86% for low-grade Ta and 95% for high-grade Ta disease. A treatment-response signature reached AUC 0.93 in the BCG training cohort and was tested in separate 57-patient BCG and 38-patient intravesical-chemotherapy cohorts. These are assay-development and validation results, not evidence that test-guided care improves outcomes.",
    whyMatters: "Bladder-cancer diagnosis and surveillance rely heavily on repeated cystoscopy and urine cytology, while BCG shortages make treatment selection consequential. A validated noninvasive RNA assay could reduce surveillance burden, identify residual disease, and help allocate BCG or chemotherapy, but clinical utility has not yet been established.",
    whoAffected: "People evaluated or monitored for bladder cancer, urologists, pathologists, molecular laboratories, BCG and intravesical-therapy programs, payers, regulators, and health systems managing recurrent surveillance and treatment shortages.",
    decisionImpact: "Supports larger prospective, multicenter validation and prespecified clinical-utility trials. It should not replace cystoscopy, cytology, pathology, or guideline-directed treatment, and the exploratory response signature should not yet determine BCG versus chemotherapy.",
    evidenceStrength: "Moderate emerging diagnostic evidence: peer-reviewed, multicohort assay development with locked-model validation and longitudinal samples. Clinical utility remains unproven, treatment-response cohorts are small, and no randomized test-guided management trial was reported.",
    limitations: "Investigational research assay; observational and assay-development design; repeated samples from some participants; selected cohorts and laboratory workflow; incomplete evidence on spectrum bias, calibration, false-positive consequences, interval cancers, durability, implementation, cost-effectiveness, and outcome improvement; small response-prediction cohorts; inventor patents, company ownership interests, and commercial-development conflicts were disclosed.",
    indiaImpact: "No India cohort, CDSCO or ICMR authorization, Indian laboratory validation, official India price, reimbursement decision, procurement action, implementation program, or announced India launch was verified. Local performance would need validation across hematuria pathways, recurrence risk, infection and inflammation patterns, and laboratory infrastructure.",
    cost: "Not reported. No official assay price, reimbursement decision, procurement figure, per-test laboratory cost, or cost-effectiveness result was disclosed.",
    nextMilestone: "Prospective multicenter replication, prespecified comparison with cystoscopy and cytology in intended-use populations, randomized or pragmatic test-guided management evidence, analytic validation, regulatory review, implementation and cost-effectiveness studies, and any India-specific validation or authorization.",
    verification: "Verified from the 2 October 2026 Nature Medicine publication and Stanford Medicine's institutional report. The study authors state that findings require replication before routine clinical use; Stanford also disclosed patent and Resero Bio interests among several investigators.",
    source: "https://doi.org/10.1038/s41591-026-04673-3",
    secondarySource: "https://med.stanford.edu/news/all-news/2026/10/bladder-cancer-test.html"
  },
  {
    id: "virage-vcn01-pancreatic-cancer-2026",
    title: "VIRAGE VCN-01 plus chemotherapy in metastatic pancreatic cancer",
    short: "VIRAGE VCN-01 Phase IIb",
    category: "Investigational therapy / oncolytic virus",
    status: "published",
    statusLabel: "Peer-reviewed randomized Phase IIb",
    geography: "United States and Spain; 14-center trial",
    date: "30 September 2026",
    cancer: "Newly diagnosed metastatic pancreatic ductal adenocarcinoma",
    issue: "VIRAGE evaluated two intravenous doses of the hyaluronidase-expressing oncolytic adenovirus zabilugene almadenorepvec (VCN-01) added to first-line gemcitabine plus nab-paclitaxel.",
    organization: "Theriva Biologics; United States and Spanish investigators; Nature Medicine",
    population: "The multinational open-label trial randomized 112 adults. The publication abstract reports an intent-to-treat efficacy population of 101 patients, 53 assigned VCN-01 plus chemotherapy and 48 chemotherapy alone, and a full analysis set of 96 patients, 48 per group.",
    comparator: "Two intravenous VCN-01 doses, approximately 14 weeks apart, plus gemcitabine and nab-paclitaxel versus gemcitabine and nab-paclitaxel alone.",
    endpoint: "Primary endpoints were overall survival in the intent-to-treat and full analysis set populations and safety and tolerability. Secondary endpoints included progression-free survival, response, disease control, duration of response, and CA 19-9 change.",
    effect: "In the intent-to-treat population, median OS was 10.6 versus 8.6 months, HR 0.69 (95% CI 0.42-1.12; p=0.196), and median PFS was 5.6 versus 4.6 months, HR 0.63 (95% CI 0.40-1.00; p=0.046). In the full analysis set, median OS was 10.8 versus 8.6 months, HR 0.57 (95% CI 0.34-0.96; p=0.055), median PFS was 7.0 versus 4.6 months, HR 0.55 (95% CI 0.34-0.88; p=0.011), and duration of response was 11.2 versus 5.4 months, HR 0.22 (95% CI 0.08-0.63; p=0.004). Overall response and disease-control rates did not differ significantly. More frequent VCN-01-related events included pyrexia, flu-like symptoms, elevated liver enzymes, and decreased platelets; serious VCN-01-related events occurred in 22.6%, and one fatal event in each arm was not considered treatment related.",
    whyMatters: "Metastatic pancreatic cancer has limited first-line options and has historically been resistant to immunotherapy. A randomized signal for a systemically administered, stroma-modifying oncolytic virus is scientifically important, but the mixed primary OS results make a blinded Phase III confirmation essential before practice adoption.",
    whoAffected: "Patients with newly diagnosed metastatic pancreatic ductal adenocarcinoma, gastrointestinal oncologists, infusion services, viral-vector manufacturers, regulators, trial groups, and health systems considering how an intravenous oncolytic-virus platform could fit with chemotherapy.",
    decisionImpact: "Supports continued controlled development and Phase III planning rather than routine clinical use. The non-significant intent-to-treat OS result and analysis-population differences should prevent the favorable full-analysis-set result from being presented as definitive survival benefit.",
    evidenceStrength: "Moderate emerging evidence: peer-reviewed, randomized, multinational Phase IIb evidence with a concurrent control and reported confidence intervals. It remains open label, industry sponsored, relatively small, and internally mixed across prespecified analysis populations.",
    limitations: "The intent-to-treat OS endpoint was not statistically significant; the full-analysis-set OS p value was 0.055 despite a confidence interval excluding 1; the abstract and earlier sponsor materials use differing labels for the 101-patient analysis population; the trial was open label and sponsor funded; the control did not include NALIRIFOX; quality-of-life, cost-effectiveness, and definitive Phase III evidence are absent; and exploratory two-dose subgroup findings may reflect post-randomization selection.",
    indiaImpact: "No Indian trial site, CDSCO authorization, official India price, reimbursement decision, procurement action, named-patient access pathway, manufacturing arrangement, or India launch date was verified. India relevance remains investigational and indirect.",
    cost: "Not reported. No official product price, administration cost, India price, reimbursement decision, procurement figure, or cost-effectiveness result was verified.",
    nextMilestone: "Blinded Phase III design and initiation, confirmation of the optimal repeated-dose schedule, regulator feedback, longer survival and safety follow-up, quality-of-life and cost evidence, and any official India development or access milestone.",
    verification: "Verified from the 30 September 2026 peer-reviewed Nature Medicine publication, ClinicalTrials.gov NCT05673811 and the sponsor trial overview. The dashboard preserves the non-significant intent-to-treat OS result and does not represent VCN-01 as approved or practice changing.",
    source: "https://doi.org/10.1038/s41591-026-04705-y",
    secondarySource: "https://clinicaltrials.gov/study/NCT05673811"
  },
  {
    id: "aztound-astx030-mds-cmml-2026",
    title: "AZTOUND oral azacitidine-cedazuridine Phase III topline",
    short: "AZTOUND ASTX030 topline",
    category: "Care delivery / oral therapy",
    status: "regulatory",
    statusLabel: "Sponsor topline Phase III; NDA planned",
    geography: "Multinational Phase III; planned United States filing",
    date: "30 September 2026",
    cancer: "Myelodysplastic syndromes and chronic myelomonocytic leukemia",
    issue: "Taiho reported that oral azacitidine plus cedazuridine (ASTX030) met the Phase III AZTOUND pharmacokinetic primary endpoint versus subcutaneous azacitidine and said it intends to submit a US New Drug Application.",
    organization: "Taiho Oncology; Taiho Pharmaceutical",
    population: "Eighty-eight adults with myelodysplastic syndromes or chronic myelomonocytic leukemia enrolled in the randomized open-label crossover Phase III monotherapy portion of NCT04256317.",
    comparator: "Oral azacitidine plus cedazuridine versus subcutaneous azacitidine in a crossover design.",
    endpoint: "Primary endpoint was the ratio of azacitidine total-cycle area under the concentration-time curve from 0 to 24 hours after oral ASTX030 versus subcutaneous azacitidine.",
    effect: "The sponsor reported that the total-cycle AUC0-24 exposure endpoint was met and that safety was consistent with parenteral azacitidine. Numerical exposure ratios, confidence intervals, response outcomes, transfusion outcomes, survival, quality-of-life results, and detailed adverse-event tables were not disclosed.",
    whyMatters: "A fully oral azacitidine regimen could reduce repeated injection and clinic burden for adults with MDS or CMML, but this announcement establishes a pharmacokinetic bridge rather than comparative improvement in survival, response, symptoms, or quality of life.",
    whoAffected: "Adults receiving azacitidine for MDS or CMML, hematologists, infusion and pharmacy services, caregivers, regulators, payers, and systems trying to reduce repeated parenteral-treatment visits.",
    decisionImpact: "Supports preparation for a potential US filing and full data review. It should not change routine treatment before regulatory assessment, numerical pharmacokinetic and safety disclosure, and clarification of adherence, clinical outcomes, and payer access.",
    evidenceStrength: "Moderate but incomplete: randomized Phase III crossover evidence and an official sponsor result, cross-checked against NCT04256317 and the NCI trial record. The finding remains press-release-only and numerical results have not yet been presented or peer reviewed.",
    limitations: "Sponsor topline only; primary endpoint is pharmacokinetic rather than a direct patient-outcome endpoint; open-label crossover design; no numerical AUC ratio or confidence interval; no complete safety, response, survival, transfusion, quality-of-life, adherence, or subgroup results; no submitted or accepted NDA; and no health-authority approval.",
    indiaImpact: "No Indian trial site, CDSCO filing or authorization, official India price, reimbursement decision, procurement action, access program, manufacturing arrangement, or India launch date was verified.",
    cost: "Not reported. No official US or India price, comparative administration cost, reimbursement decision, procurement figure, or cost-effectiveness result was disclosed.",
    nextMilestone: "International conference presentation, peer-reviewed full report, numerical pharmacokinetic and safety results, US NDA submission and acceptance, regulator review, adherence and quality-of-life evidence, and any official India regulatory or access development.",
    verification: "Verified from Taiho Oncology's 30 September 2026 official release and cross-checked against ClinicalTrials.gov/NCI trial identifier NCT04256317. The record explicitly distinguishes a planned NDA from submission, acceptance, or approval.",
    source: "https://www.taihooncology.com/us/news/taiho-oncology-and-taiho-pharmaceutical-announce-positive-topline-results-in-phase-3-aztound-trial-evaluating-oral-azacitidine-and-cedazuridine-in-myelodysplastic-syndromes-or-chronic-myelomonocytic-leukemia/",
    secondarySource: "https://www.cancer.gov/research/participate/clinical-trials-search/v?id=NCT04256317"
  },
  {
    id: "roads-gammatile-brain-metastases-2026",
    title: "ROADS intraoperative GammaTile for resected brain metastases",
    short: "ROADS GammaTile Phase III",
    category: "Surgery / intraoperative radiotherapy",
    status: "published",
    statusLabel: "Peer-reviewed randomized Phase III",
    geography: "United States; 32-center multicenter trial",
    date: "28 September 2026",
    cancer: "Newly diagnosed operable brain metastases from solid tumors",
    issue: "ROADS compared immediate cesium-131 collagen tile-based radiation implanted in the resection cavity with standard postoperative stereotactic radiation after surgery for one newly diagnosed resectable brain metastasis.",
    organization: "UT MD Anderson Cancer Center-led investigators; GT Medical Technologies; Journal of Clinical Oncology",
    population: "230 patients were randomized 1:1; the modified intention-to-treat analysis included 204 patients who underwent surgery and had follow-up information. Up to five additional unresected brain metastases were permitted and treated with stereotactic radiation in both groups.",
    comparator: "Surgical resection plus immediate GammaTile cesium-131 tile-based radiotherapy versus surgical resection followed by postoperative stereotactic radiotherapy.",
    endpoint: "Co-primary endpoints were time to surgical-bed recurrence and surgical-bed recurrence-free survival. Secondary outcomes included OS, leptomeningeal disease, radiation necrosis, treatment-related adverse events, and treatment completion time.",
    effect: "At 12 months, surgical-site recurrence was 1.3% with tile-based radiotherapy versus 15.4% with postoperative stereotactic radiotherapy; HR 0.07 (95% CI 0.01-0.56; p=0.012). Surgical-bed recurrence-free survival favored GammaTile, HR 0.48 (95% CI 0.30-0.76; p=0.002). Median OS was 42.5 versus 17.6 months, HR 0.59 (95% CI 0.37-0.96; p=0.032).",
    whyMatters: "Immediate intraoperative radiation may substantially reduce local recurrence, remove the postoperative scheduling gap, and allow faster return to systemic treatment for patients requiring brain-metastasis surgery.",
    whoAffected: "Patients with operable brain metastases, neurosurgeons, radiation oncologists, neuro-oncology teams, hospitals with brachytherapy handling capability, payers, and services coordinating postoperative systemic therapy.",
    decisionImpact: "Supports discussing intraoperative cesium-131 tile-based radiotherapy as a new option at experienced centers. The OS result is clinically important but was secondary and unexpected, and should not be assumed to arise solely from local treatment without further follow-up and external confirmation.",
    evidenceStrength: "High emerging evidence: peer-reviewed, randomized, multicenter Phase III comparison with independently reviewed recurrence outcomes. The industry-sponsored trial used a modified intention-to-treat population and had relatively short median follow-up at the original analysis.",
    limitations: "Open-label design; sponsor funding; 204 of 230 randomized patients in the modified intention-to-treat analysis; selected surgically eligible population; limited follow-up for late toxicity and durable survival; and no direct evidence that faster radiation completion caused the secondary OS difference. Broader reproducibility, training, radiation-safety workflow, and cost-effectiveness remain unresolved.",
    indiaImpact: "Potentially relevant to Indian tertiary neuro-oncology centers, but no Indian trial site, CDSCO status for this use, national guideline adoption, official local distributor or launch, reimbursement decision, procurement action, capacity program, or implementation study was verified.",
    cost: "Not reported. No official procedure price, device price, India price, comparative episode cost, reimbursement decision, procurement figure, or cost-effectiveness result was verified.",
    nextMilestone: "Longer peer-reviewed follow-up, guideline review, external implementation evidence, late toxicity and neurocognitive outcomes, cost-effectiveness analysis, and verified India regulatory and access status.",
    verification: "Verified from the Journal of Clinical Oncology rapid communication DOI JCO-26-01894, the trial's ASCO LBA2000 report, and UT MD Anderson's 28 September institutional summary. GammaTile is described as FDA-cleared; the record does not represent the trial as a new FDA approval or universal standard.",
    source: "https://ascopubs.org/doi/10.1200/JCO-26-01894",
    secondarySource: "https://www.mdanderson.org/newsroom/research-newsroom/researchers-suggest-tile-based-radiation-therapy-as-standard-of-care-to-lower-risk-of-recurrence-in-brain-metastases.h00-159858501.html"
  },
  {
    id: "saffron-savolitinib-osimertinib-us-nda",
    title: "SAFFRON savolitinib-osimertinib regulatory reviews",
    short: "SAFFRON US/EU/Japan filings",
    category: "Regulatory filing / targeted therapy",
    status: "regulatory",
    statusLabel: "EU and Japan filings accepted for review; US NDA submitted; not approved",
    geography: "European Union and Japan reviews; United States submission; global Phase III trial",
    date: "2 November 2026",
    cancer: "EGFR-mutated, MET-overexpressed or MET-amplified locally advanced or metastatic non-small cell lung cancer after progression on an EGFR TKI",
    issue: "The European Medicines Agency validated and accepted AstraZeneca's Marketing Authorisation Application and Japan's Ministry of Health, Labour and Welfare accepted its New Drug Application for Orpathys (savolitinib) plus Tagrisso (osimertinib). These reviews follow the September 2026 US NDA submission and do not constitute authorization in any of the three regions.",
    organization: "AstraZeneca; HUTCHMED; European Medicines Agency; Japan Ministry of Health, Labour and Welfare; US Food and Drug Administration",
    population: "SAFFRON randomized 338 adults with EGFR-mutated, MET-overexpressed and/or amplified locally advanced or metastatic NSCLC that progressed during first- or second-line osimertinib, with 171 assigned to osimertinib plus savolitinib and 167 to platinum-pemetrexed.",
    comparator: "Oral savolitinib plus osimertinib versus pemetrexed with cisplatin or carboplatin followed by pemetrexed maintenance.",
    endpoint: "BICR-assessed progression-free survival was primary; overall survival, response, duration of response, and safety were secondary outcomes supporting the regulatory applications.",
    effect: "Median PFS was 7.6 versus 5.4 months, HR 0.55 (95% CI 0.42-0.72; p<0.001). Median OS was 17.8 versus 12.9 months, HR 0.68 (95% CI 0.50-0.91; p=0.010). Grade 3 or higher all-cause treatment-emergent adverse events occurred in 64% versus 63%; no new safety concern was identified.",
    whyMatters: "MET overexpression or amplification is a common mechanism of resistance after third-generation EGFR inhibition. A positive global randomized trial and US filing could create a biomarker-selected, chemotherapy-sparing treatment pathway after osimertinib progression.",
    whoAffected: "Patients with EGFR-mutated NSCLC progressing through a MET-driven resistance mechanism, thoracic oncologists, molecular-pathology laboratories, regulators, guideline groups, payers, and sponsors planning biomarker testing and treatment sequencing.",
    decisionImpact: "The accepted EU and Japan reviews and US submission support operational preparation for regulator decisions and validated MET testing, but they do not authorize routine use in these regions or establish reimbursement, availability, or a final label.",
    evidenceStrength: "High for comparative efficacy because SAFFRON is a randomized global Phase III trial with blinded independent review, statistically significant PFS and OS, and peer-reviewed publication. Filing status is verified from an official HUTCHMED disclosure but remains procedural rather than an authorization.",
    limitations: "No approval, European Commission decision, Japan MHLW decision, FDA acceptance notice, review designation, or US target date was announced. Open-label design, biomarker-threshold implementation, quality-of-life detail, longer safety follow-up, final labels, companion-diagnostic requirements, reimbursement, and real-world testing pathways remain unresolved.",
    indiaImpact: "The biomarker pathway is relevant to Indian patients with EGFR-mutated NSCLC, but no CDSCO filing or authorization, Indian trial-site result, official India price, reimbursement or procurement decision, access program, or India launch date was verified.",
    cost: "Not reported. No US combination price, official India price, reimbursement decision, procurement figure, biomarker-testing cost, or cost-effectiveness result was verified.",
    nextMilestone: "FDA filing acceptance and any review target, EMA CHMP and European Commission action, Japan MHLW action, final labels and companion-diagnostic requirements, reimbursement decisions, and verified India regulatory and access developments.",
    verification: "Verified from HUTCHMED's 2 November company-distributed release and its SEC-filed announcement, and cross-checked against the peer-reviewed SAFFRON report. The record distinguishes accepted regulatory review from approval and retains the US filing as submitted unless FDA publishes a separate acceptance action.",
    source: "https://www.globenewswire.com/news-release/2026/11/02/3392807/0/en/hutchmed-announces-regulatory-filings-accepted-for-review-for-orpathys-plus-tagrisso-in-met-driven-egfr-mutated-lung-cancer-in-europe-and-japan.html",
    secondarySource: "https://www.nejm.org/doi/full/10.1056/NEJMoa2611335"
  },
  {
    id: "alliance-a071801-fractionated-postop-srs",
    title: "Alliance A071801 fractionated postoperative radiosurgery",
    short: "A071801 fractionated SRS",
    category: "Radiotherapy / brain metastases",
    status: "conference",
    statusLabel: "Conference-only randomized Phase III",
    geography: "United States; NCI-sponsored Alliance multicenter trial",
    date: "28 September 2026",
    cancer: "Resected brain metastases from non-CNS solid tumors",
    issue: "Alliance A071801 directly compared three- or five-session fractionated stereotactic radiosurgery with single-session radiosurgery after resection of a brain metastasis larger than 2 cm.",
    organization: "Alliance for Clinical Trials in Oncology; National Cancer Institute; Mayo Clinic; Mass General Brigham/Dana-Farber investigators; American Society for Radiation Oncology",
    population: "242 patients with one to four brain metastases, including one surgically resected metastasis larger than 2 cm, randomized from 2019 to 2022 and followed for a median of four years.",
    comparator: "Fractionated stereotactic radiosurgery in three or five sessions, with dose based on cavity size, versus single-session stereotactic radiosurgery. Any unresected metastases were treated using the assigned schedule.",
    endpoint: "Primary decision-relevant outcome reported at ASTRO was freedom from recurrence at the surgical site; overall survival, progression of treated unresected tumors, and adverse events were also reported.",
    effect: "At one year, 87% of patients assigned fractionated radiosurgery versus 81% assigned single-session treatment remained free from recurrence at the surgical site; ASTRO reported this difference as statistically significant but did not provide the effect estimate, confidence interval, or p value in the public release. Median OS was 29 versus 20 months, with a reported 31% lower risk of death after adjustment. Progression of treated unresected tumors occurred in 4% versus 11%, a difference that was not statistically significant.",
    whyMatters: "This is the first randomized Phase III comparison of postoperative fractionated and single-session radiosurgery for larger resection cavities. It supports a practice already adopted from retrospective evidence while retaining the convenience and tissue-sparing rationale of focal treatment.",
    whoAffected: "Patients undergoing surgery for larger brain metastases, radiation oncologists, neurosurgeons, multidisciplinary neuro-oncology teams, treatment-planning services, and payers.",
    decisionImpact: "Supports considering three to five postoperative sessions rather than one session for appropriately selected larger resection cavities. The unexpected survival result should not be treated as definitively causal because the trial was not designed to explain it and the public report did not provide a complete statistical table.",
    evidenceStrength: "Moderate-to-high emerging evidence: randomized multicenter Phase III data with four-year median follow-up, but conference-only and not yet peer reviewed in this pass. Publicly reported local-control and survival estimates remain less complete than a full publication.",
    limitations: "Conference-only reporting; exact primary-effect estimate, confidence interval, p value, radiation doses by cavity size, subgroup results, and full adverse-event table were not available in the captured public release. The survival difference was unexpected and unexplained, and may reflect unmeasured factors despite balanced reported baseline characteristics.",
    indiaImpact: "The treatment approach is technically relevant to Indian centers with stereotactic-radiotherapy capability, but no Indian trial site, national guideline change, reimbursement decision, procurement action, capacity initiative, or implementation milestone was verified.",
    cost: "Not reported. No comparative treatment-course cost, India tariff, reimbursement decision, procurement figure, or cost-effectiveness result was verified; fractionation adds visits and planning/delivery capacity relative to a single session.",
    nextMilestone: "Peer-reviewed publication with the complete statistical and safety dataset, guideline review, external validation of the survival finding, subgroup analyses, and implementation or access evidence in resource-constrained settings.",
    verification: "Verified from ASTRO's 28 September 2026 official release and meeting report for late-breaking abstract LBA 01. The record is explicitly conference-only and does not infer a regulatory action or universal standard for every resection cavity.",
    source: "https://www.astro.org/news-and-publications/news-and-media-center/news-releases/2026/fractionated-radiosurgery-reduces-cancer-recurrence-after-surgery-for-large-brain-metastases",
    secondarySource: "https://www.eurekalert.org/news-releases/1145265"
  },
  {
    id: "nrg-cc009-srs-sclc-brain-metastases",
    title: "NRG-CC009 focused radiosurgery for SCLC brain metastases",
    short: "NRG-CC009 SRS versus HA-WBRT",
    category: "Radiotherapy / brain metastases",
    status: "conference",
    statusLabel: "Conference-only randomized Phase III",
    geography: "United States and Canada; NRG Oncology multicenter trial",
    date: "28 September 2026",
    cancer: "Small-cell lung cancer with brain metastases",
    issue: "NRG-CC009 tested stereotactic radiosurgery to visible brain metastases against modern hippocampal-avoidant whole-brain radiotherapy plus memantine, addressing a population historically excluded from radiosurgery trials.",
    organization: "NRG Oncology; participating North American centers; American Society for Radiation Oncology",
    population: "151 patients randomized from February 2021 to June 2026. Eligible patients had SCLC diagnosed within five years, brain metastases no larger than 4 cm, total intracranial tumor volume no greater than 30 cubic centimeters, and a median of two metastases; the protocol later removed its initial ten-lesion cap.",
    comparator: "Stereotactic radiosurgery to visible metastases versus hippocampal-avoidant whole-brain radiotherapy plus memantine.",
    endpoint: "Primary endpoint was neurocognitive failure on standardized memory, verbal-fluency, and executive-function tests with death without failure treated as a competing risk. Secondary endpoints included OS, intracranial progression, neurologic death, salvage therapy, and grade 3-5 treatment-related adverse events.",
    effect: "Neurocognitive failure did not differ significantly: adjusted HR 0.83 (95% CI 0.53-1.28; p=0.39). Median OS was 17.4 months with SRS versus 8.6 months with HA-WBRT plus memantine, adjusted HR 0.60 (95% CI 0.39-0.91; p=0.016). Adjusted intracranial failure, neurologic mortality, salvage treatment, and treatment-related grade 3-5 adverse events did not differ significantly.",
    whyMatters: "This is the first randomized Phase III comparison of the two modern approaches in SCLC brain metastases and challenges automatic reliance on whole-brain treatment for every appropriately selected patient.",
    whoAffected: "Patients with SCLC brain metastases, thoracic and radiation oncologists, neuro-oncology teams, MRI-surveillance services, patients prioritizing treatment burden and cognitive outcomes, and payers.",
    decisionImpact: "Supports SRS as a reasonable standard-of-care option for selected patients able to undergo focal treatment and close MRI surveillance. It does not prove that SRS improves cognition or definitively causes longer survival; treatment selection should account for intracranial disease burden, prognosis, follow-up capacity, and salvage access.",
    evidenceStrength: "Moderate-to-high emerging evidence: randomized Phase III trial with a prespecified cognitive endpoint and an active modern comparator, but conference-only, under the 200-patient target, and with only 9.5 months' median follow-up among survivors.",
    limitations: "The primary neurocognitive endpoint was negative. The OS finding was secondary and the trial was not specifically powered to prove a survival benefit; unmeasured imbalance and differential availability for later cognitive testing remain possible. Full quality-of-life, lesion-level control, salvage, and toxicity detail awaits publication.",
    indiaImpact: "SRS and whole-brain radiotherapy are available at selected Indian centers, but no India-specific trial cohort, guideline change, reimbursement decision, procurement action, price comparison, or national implementation milestone was verified. MRI surveillance and salvage access may constrain applicability.",
    cost: "Not reported. No comparative cost, India tariff, reimbursement decision, procurement figure, or cost-effectiveness result was verified; SRS may reduce whole-brain exposure but requires stereotactic planning and serial MRI surveillance.",
    nextMilestone: "Peer-reviewed publication, longer follow-up, explanation and replication of the secondary OS finding, complete cognitive and quality-of-life results, guideline review, and implementation evidence across different resource settings.",
    verification: "Verified from ASTRO's LBA 02 abstract, official 28 September 2026 release, and NRG Oncology protocol page. The record preserves the negative primary endpoint and labels the survival finding as secondary.",
    source: "https://amportal.astro.org/sessions/pl-01-22946/nrg-cc009-a-phase-iii-trial-of-stereotactic-radiosurgery-srs-vs-hippocampal-avoidant-whole-br-114061",
    secondarySource: "https://www.nrgoncology.org/Clinical-Trials/Protocol/nrg-cc009/"
  },
  {
    id: "pace-a-sbrt-versus-prostatectomy-2026",
    title: "PACE-A five-fraction SBRT versus prostatectomy",
    short: "PACE-A mature randomized outcomes",
    category: "Radiotherapy / surgery comparison",
    status: "conference",
    statusLabel: "Conference-only randomized Phase III",
    geography: "United Kingdom; eight-center trial",
    date: "28 September 2026",
    cancer: "Predominantly low- or favorable intermediate-risk localized prostate cancer",
    issue: "PACE-A reported mature cancer-control and five-year functional outcomes from the first randomized Phase III comparison of contemporary five-fraction prostate SBRT with radical prostatectomy.",
    organization: "The Royal Marsden; Institute of Cancer Research Clinical Trials and Statistics Unit; PACE investigators; American Society for Radiation Oncology",
    population: "123 surgery-eligible patients randomized from 2012 to 2022; 94% had low- or intermediate-risk localized disease, median age was 65.5 years, and androgen-deprivation therapy was not permitted.",
    comparator: "Prostate SBRT 36.25 Gy in five fractions over one to two weeks versus open, laparoscopic, or robot-assisted radical prostatectomy.",
    endpoint: "The mature report covered secondary biochemical or clinical failure, OS, clinician-reported late effects, and five-year patient-reported urinary, bowel, and sexual outcomes. Earlier co-primary two-year functional outcomes had already been published.",
    effect: "Thirteen biochemical or clinical failures occurred: five after SBRT and eight after surgery, HR 0.48 (95% CI 0.16-1.46; p=0.18). Failure-free rates were 94% versus 95% at five years and 91% versus 84% at eight years, with no statistically significant difference. Five-year daily-pad use was 8% after SBRT versus 48% after surgery. Median five-year erectile-function scores were 19 versus 5; no prostate-cancer deaths occurred.",
    whyMatters: "Patients choosing definitive treatment need contemporary randomized evidence on both tumor control and durable urinary, bowel, and sexual trade-offs. PACE-A directly informs shared decision-making between a short non-surgical course and surgery.",
    whoAffected: "Men with localized prostate cancer who require treatment and are eligible for both approaches, urologists, radiation oncologists, multidisciplinary prostate clinics, rehabilitation services, and payers.",
    decisionImpact: "Supports discussing five-fraction SBRT as an effective non-surgical option with lower long-term urinary-pad use and better sexual outcomes in a selected favorable-risk population. It does not establish oncologic equivalence or superiority because the trial was small, had only 13 failure events, and was not designed to establish noninferiority for cancer control.",
    evidenceStrength: "Moderate emerging evidence: randomized Phase III design and median eight-year follow-up, supported by earlier peer-reviewed functional results, but this mature analysis is conference-only and statistically underpowered for definitive comparative cancer-control conclusions.",
    limitations: "Only 123 patients at eight UK centers, few cancer events, incomplete five-year patient-reported follow-up, treatment-received analyses for some outcomes, and limited applicability to high-risk disease or patients requiring androgen-deprivation therapy. Different PSA failure definitions after radiation and surgery also complicate direct comparison.",
    indiaImpact: "The shared-decision evidence is relevant to Indian prostate-cancer services, but no India site, CDSCO issue, national guideline update, reimbursement decision, procurement action, official comparative price, or capacity milestone was verified. SBRT access and treatment quality vary by center.",
    cost: "Not reported. No official comparative episode cost, India tariff, reimbursement decision, procurement figure, or cost-effectiveness result was verified; SBRT requires five treatment visits while surgery carries operative and recovery resource use.",
    nextMilestone: "Peer-reviewed mature publication, continued follow-up for metastasis and cancer-specific survival, clarification of missing patient-reported data, guideline review, and comparative effectiveness and cost evidence in broader populations.",
    verification: "Verified from ASTRO's official 28 September 2026 release as syndicated by Newswise, the ASTRO meeting abstract, and the PACE protocol. The dashboard makes no cross-modality superiority claim for cancer control.",
    source: "https://www.newswise.com/articles/five-treatment-radiation-therapy-offers-effective-nonsurgical-alternative-for-localized-prostate-cancer",
    secondarySource: "https://www.icr.ac.uk/docs/default-source/clinical-trials/trial-documents/pace/pace_protocol_v13_18-10-2023_clean.pdf"
  },
  {
    id: "soft-preop-pancreatic-sbrt-2026",
    title: "SOFT Preop pancreatic SBRT versus chemoradiotherapy",
    short: "SOFT Preop randomized Phase II",
    category: "Radiotherapy / surgery pathway",
    status: "conference",
    statusLabel: "Conference-only randomized Phase II",
    geography: "United States; multicenter trial",
    date: "28 September 2026",
    cancer: "Resectable, borderline-resectable, or selected locally advanced pancreatic adenocarcinoma",
    issue: "SOFT Preop compared five-treatment preoperative SBRT with 28-fraction conventionally fractionated chemoradiotherapy after neoadjuvant chemotherapy.",
    organization: "Medical College of Wisconsin-led investigators; participating centers; American Society for Radiation Oncology",
    population: "102 patients enrolled after at least one month of neoadjuvant chemotherapy; four withdrew and 83 of 98 evaluable patients completed all intended therapy including surgery. Resectability groups were 38% resectable, 42% borderline, and 20% locally advanced type A.",
    comparator: "SBRT with 25 Gy in five fractions to elective nodes and 33-40 Gy in five fractions to the primary tumor without concurrent chemotherapy versus 50.4 Gy in 28 fractions with weekly gemcitabine or capecitabine.",
    endpoint: "Primary endpoint was pathologic lymph-node positivity. Secondary endpoints included resection completion, pathologic response, margin status, PFS, OS, quality of life, physician-reported toxicity, and surgical complications.",
    effect: "Node positivity was 41% with SBRT versus 38% with chemoradiotherapy (p=0.754). Median PFS was 14.28 versus 21.6 months (p=0.96), and median OS from enrollment was 26.04 versus 42.96 months (p=0.639); no efficacy difference was established. Intended therapy including surgery was completed by 41 versus 42 patients, and surgical complications did not differ. SBRT better preserved physical function, global physical health, and fatigue (p<0.05).",
    whyMatters: "A five-treatment course could reduce treatment and travel burden before major pancreatic surgery without an observed loss in pathologic or surgical outcomes, while preserving patient-reported function during therapy.",
    whoAffected: "Patients receiving neoadjuvant treatment for potentially operable pancreatic cancer, surgical and radiation oncologists, multidisciplinary pancreas programs, caregivers, and services where six weeks of daily treatment creates access burden.",
    decisionImpact: "Supports further evaluation and individualized use of short-course SBRT in experienced multidisciplinary programs. It does not establish superior tumor control or survival, and the numerically longer OS with conventional chemoradiotherapy was not statistically significant.",
    evidenceStrength: "Moderate emerging evidence: prospective randomized Phase II comparison with a patient-centered quality-of-life signal, but conference-only, small, heterogeneous by resectability, and not powered to establish survival equivalence or noninferiority.",
    limitations: "Phase II sample; heterogeneous resectable, borderline, and selected locally advanced population; varied induction chemotherapy exposure; most SBRT delivered with 1.5-T adaptive MRI guidance that may not be widely available; multiple secondary quality-of-life comparisons; and no statistically significant primary or survival advantage.",
    indiaImpact: "The shorter schedule may reduce travel burden in India, but no Indian trial cohort, national guideline update, reimbursement decision, official tariff comparison, procurement action, MRI-linac capacity initiative, or implementation milestone was verified.",
    cost: "Not reported. No official comparative cost, India tariff, reimbursement decision, procurement figure, or cost-effectiveness result was verified; five fractions reduce visits but adaptive MRI-guided delivery may require specialized infrastructure.",
    nextMilestone: "Peer-reviewed publication, larger confirmatory comparison, detailed toxicity and surgical-complication tables, subgroup analysis by resectability and chemotherapy, longer survival follow-up, and implementation evidence outside specialist MRI-guided centers.",
    verification: "Verified from ASTRO's LBA 08 abstract and official 28 September 2026 release as syndicated by Newswise. The record preserves the neutral primary and survival results and labels the quality-of-life finding as secondary.",
    source: "https://amportal.astro.org/sessions/lba-01-22916/a-randomized-phase-ii-clinical-trial-of-stereotactic-body-radiation-therapy-or-conventionally-114057",
    secondarySource: "https://www.newswise.com/articles/short-course-radiation-therapy-better-preserves-physical-function-before-pancreatic-cancer-surgery/"
  },
  {
    id: "iarc-lung-cancer-screening-volume21",
    title: "IARC lung-cancer screening evaluation",
    short: "IARC LDCT evaluation",
    category: "Screening guideline / public health",
    status: "systems",
    statusLabel: "IARC Group A LDCT evaluation",
    geography: "Global evidence evaluation",
    date: "24 September 2026",
    cancer: "Lung cancer",
    issue: "IARC's independent Working Group evaluated lung-cancer screening methods and classified low-dose computed tomography for high-risk individuals selected by age and smoking history as established to reduce lung-cancer mortality and stage III-IV incidence.",
    organization: "International Agency for Research on Cancer / World Health Organization; IARC Handbooks of Cancer Prevention Working Group",
    population: "People at high risk of lung cancer based on age and smoking history; exact eligibility thresholds and screening intervals depend on programme design and were not specified in the summary evaluation.",
    comparator: "Evidence synthesis across experimental and observational studies of LDCT and chest radiography, with or without sputum cytology; no single trial comparator applies.",
    endpoint: "Reduction in lung-cancer mortality and reduction in the incidence of stage III-IV lung cancer, together with screening harms and implementation requirements.",
    effect: "IARC assigned LDCT Group A for both reduced lung-cancer mortality and reduced stage III-IV incidence, meaning the method is established to reduce those outcomes when appropriately targeted to high-risk individuals. Chest radiography, with or without sputum cytology, was Group C for both outcomes because the evidence was not classifiable. No pooled effect size or confidence interval was reported in the summary evaluation.",
    whyMatters: "This is a regulator-independent global evidence classification that can shape national screening policy and distinguishes an established mortality-reducing method from unproven alternatives. It also makes programme quality, diagnostic follow-up, equitable access, and tobacco cessation part of the decision rather than treating the scan as a stand-alone intervention.",
    whoAffected: "High-risk adults, primary-care and tobacco-cessation services, radiology and thoracic teams, public-health agencies, payers, programme planners, and countries considering organized lung-cancer screening.",
    decisionImpact: "Supports organized, quality-assured LDCT screening for appropriately selected high-risk populations where diagnostic and treatment pathways can be delivered. It does not justify population-wide CT screening, chest-radiography screening, or implementation without follow-up capacity and harm monitoring.",
    evidenceStrength: "High for the direction of the LDCT mortality and late-stage conclusions because they result from an independent IARC Working Group review and a peer-reviewed NEJM Special Report. The detailed Volume 21 assessments were still in preparation at the time of this update.",
    limitations: "The summary does not provide one universal age, smoking-exposure, stopping, or screening-frequency threshold, nor pooled effect sizes or confidence intervals. False positives, overdiagnosis, overtreatment, procedure complications, radiation-induced cancer, psychological effects, infrastructure, workforce, quality assurance, and equitable access remain material implementation constraints.",
    indiaImpact: "The evaluation is directly relevant to India's large tobacco-related lung-cancer burden, but no new national LDCT screening recommendation, eligibility standard, funded programme, reimbursement, procurement action, capacity plan, or implementation milestone was verified. Any Indian programme would need risk criteria, smoking-cessation integration, quality assurance, diagnostic follow-up, and treatment capacity.",
    cost: "Not applicable as a medicine price. No India programme budget, per-person screening price, reimbursement decision, procurement figure, or India-specific cost-effectiveness result was reported in the summary evaluation.",
    nextMilestone: "Publication of the complete IARC Handbooks Volume 21 assessments, country-specific guideline responses, defined eligibility and quality standards, implementation and equity evidence, and any official Indian policy or funded pilot milestone.",
    verification: "Verified from IARC's 24 September 2026 press release, posted evaluation table, and the NEJM Special Report DOI. The record represents a global evidence evaluation, not a new trial, WHO treatment guideline, or India policy change.",
    source: "https://www.iarc.who.int/wp-content/uploads/2026/09/pr385_E.pdf",
    secondarySource: "https://www.nejm.org/doi/10.1056/NEJMsb2608211"
  },
  {
    id: "advance-aumolertinib-radiotherapy-stage3-nsclc",
    title: "ADVANCE aumolertinib plus radiotherapy",
    short: "ADVANCE chemotherapy-free strategy",
    category: "Radiotherapy / targeted therapy strategy",
    status: "conference",
    statusLabel: "Peer-reviewed early-stopped Phase III",
    geography: "China; randomized trial at 11 enrolling sites with supportive multicenter real-world cohort",
    date: "21 September 2026",
    cancer: "Unresectable stage III non-squamous NSCLC with centrally confirmed EGFR exon 19 deletion or L858R mutation",
    issue: "The peer-reviewed ADVANCE trial tested nine weeks of induction aumolertinib followed by concurrent aumolertinib plus definitive radiotherapy and aumolertinib consolidation as a chemotherapy-free alternative to platinum-based concurrent chemoradiotherapy.",
    organization: "Cancer Hospital, Chinese Academy of Medical Sciences-led investigators; Jiangsu Hansoh Pharmaceutical Group supplied aumolertinib and chemotherapy agents",
    population: "43 of a planned 98 patients were randomized: 24 to aumolertinib plus radiotherapy and 19 to concurrent chemoradiotherapy. Eligible adults were 18-75 years old, ECOG 0-1, treatment-naive, and had unresectable stage IIIA-C non-squamous NSCLC with EGFR exon 19 deletion or L858R mutation.",
    comparator: "Aumolertinib 110 mg once daily for nine weeks, then concurrent aumolertinib plus 60 Gy radiotherapy and consolidation aumolertinib, versus two cycles of platinum-based concurrent chemoradiotherapy with optional consolidation chemotherapy or surveillance. The control did not include post-chemoradiotherapy osimertinib, which became a relevant standard after LAURA.",
    endpoint: "Primary endpoint was progression-free survival in the intention-to-treat population; secondary outcomes included overall survival, objective response, radiotherapy volumes, safety, and quality of life.",
    effect: "At median follow-up of 25.5 months, median PFS was 34.0 months (95% CI 16.0-52.1) versus 7.4 months (95% CI 4.8-10.0), HR 0.15 (95% CI 0.06-0.38; p<0.001). Median OS was not reached versus 30.5 months, HR 0.32 with p=0.09. ORR was 70.8% versus 63.2% (p=0.75). The trial stopped early after 25 PFS events and randomized only 43 patients.",
    whyMatters: "A chemotherapy-free targeted-radiotherapy strategy could reduce hematologic and gastrointestinal burden while preserving curative-intent local treatment for a molecularly defined stage III population. The result is hypothesis-strengthening rather than practice-defining because its precision and external validity are limited.",
    whoAffected: "Patients with unresectable EGFR-mutated stage III NSCLC, thoracic oncologists, radiation oncologists, molecular-testing programs, multidisciplinary tumor boards, regulators, payers, and developers of EGFR-directed chemoradiation alternatives.",
    decisionImpact: "Supports larger confirmatory trials and careful trial consideration. It should not replace current chemoradiotherapy followed by guideline-concordant EGFR-targeted consolidation because the study was severely under-enrolled, stopped early outside a prespecified efficacy boundary, and used a control that became outdated during enrollment.",
    evidenceStrength: "Moderate as an emerging randomized signal: peer-reviewed, prospectively registered Phase III evidence with blinded radiologic review and complete follow-up, but only 43 patients were randomized, the open-label trial stopped early, and the supportive real-world cohort was nonrandomized.",
    limitations: "China-only population; planned sample 98 but randomized sample 43; open-label design; premature closure prompted by observed PFS separation, slow accrual, and loss of equipoise; efficacy stopping was not prespecified; possible overestimation from early stopping; immature OS; 60% crossover to aumolertinib after control-arm progression; nonrandomized real-world validation; and a control arm without the later LAURA osimertinib-consolidation standard.",
    indiaImpact: "CDSCO's oncology SEC reviewed Glenmark's April 2026 proposal to manufacture and market aumolertinib 55 mg with a Phase III waiver. The committee did not support the waiver at that stage and requested Southeast Asian subset data and a structured Phase IV protocol. No CDSCO authorization for aumolertinib or this radiotherapy regimen, official India price, reimbursement, procurement, access program, or launch date was verified.",
    cost: "No official regimen cost, aumolertinib price in India, comparative radiotherapy cost, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Adequately powered randomized comparison against a contemporary control including post-chemoradiotherapy EGFR-targeted consolidation, mature OS and late pulmonary toxicity, broader geographic validation, guideline review, and any completed CDSCO evaluation or official India access milestone.",
    verification: "Verified from the 21 September 2026 peer-reviewed ADVANCE publication, prospective ChiCTR registration ChiCTR2000040590, the earlier ASCO 2025 abstract, and CDSCO's 7 April 2026 oncology SEC recommendation. The randomized and observational cohorts remain explicitly separated.",
    source: "https://www.nature.com/articles/s41392-026-02891-2",
    secondarySource: "https://www.chictr.org.cn/showprojEN.html?proj=65006"
  },
  {
    id: "ema-september-2026-oncology-chmp-package",
    title: "EMA September 2026 oncology CHMP package",
    short: "September CHMP oncology package",
    category: "Regulatory policy / market authorization",
    status: "systems",
    statusLabel: "Positive opinions and one withdrawal",
    geography: "European Union; European Commission decisions pending",
    date: "18 September 2026",
    cancer: "ALK-positive advanced NSCLC; platinum-resistant and advanced high-grade ovarian cancers; HER2-positive breast cancer; chemotherapy-associated myelosuppression in extensive-stage SCLC",
    issue: "EMA's September CHMP meeting produced several material oncology recommendations and one withdrawal that should not be conflated with final EU marketing authorizations.",
    organization: "European Medicines Agency CHMP; SFL Pharmaceuticals Deutschland; Corcept Therapeutics Netherlands; Biosimilar Collaborations Ireland; Pharmacosmos",
    population: "Adults with ALK-positive advanced NSCLC; adults with platinum-resistant high-grade epithelial ovarian, fallopian-tube, or primary-peritoneal cancer after one to three prior regimens; patients eligible for maintenance treatment of advanced high-grade ovarian, fallopian-tube, or primary-peritoneal cancer; adults with breast cancer eligible for pertuzumab; and patients receiving certain chemotherapy for extensive-stage SCLC.",
    comparator: "No single comparator applies to this regulatory package. The captured CHMP highlights summarize regulatory opinions and a withdrawal rather than one comparative clinical study.",
    endpoint: "CHMP recommendation or application status: positive opinions for Gevalka (ensartinib), Lifyorli (relacorilant plus nab-paclitaxel), Sepalna (senaparib), and pertuzumab biosimilar Pebrilzo; withdrawal of the Zinmyleo (trilaciclib) initial marketing-authorisation application.",
    effect: "The CHMP recommended three new oncology medicines and the first biosimilar assessed through the tailored clinical approach. Pharmacosmos had withdrawn trilaciclib's application on 22 July 2026; EMA later stated that unresolved issues included insufficient evidence of a meaningful myeloprotection benefit and insufficient reassurance that trilaciclib would not interfere with chemotherapy's anticancer activity. Product-level effect sizes and confidence intervals were not reported in the captured CHMP summaries and are not inferred here.",
    whyMatters: "The opinions could expand targeted lung-cancer, ovarian-cancer, and HER2-biosimilar options after European Commission decisions. The trilaciclib withdrawal removes an expected EU regulatory pathway for supportive care unless a new application is filed.",
    whoAffected: "Patients, oncologists, pharmacy and procurement teams, payers, regulators, manufacturers, and biomarker-testing programs across the European Economic Area; India stakeholders may also monitor biosimilar and global development implications.",
    decisionImpact: "European stakeholders can prepare for possible Commission authorizations but should not prescribe or procure on the basis of CHMP opinion alone. The trilaciclib withdrawal should be reflected in development tracking and not represented as a safety withdrawal or final negative CHMP opinion; EMA's provisional concerns remain material to any future refiling.",
    evidenceStrength: "High for the regulatory statuses and named indications because they are reported by EMA. Clinical-effect magnitude, detailed safety, pricing, reimbursement, and implementation evidence were not provided in the captured meeting highlights.",
    limitations: "Positive CHMP opinions remain pending European Commission decisions; exact final labels can change. The composite record does not replace product-specific assessment reports. Detailed clinical datasets, product-level effect sizes and confidence intervals, prices, and country reimbursement decisions were not reported in the captured summaries. Zinmyleo's withdrawal occurred on 22 July and was republished in the September meeting package rather than being a new 18 September withdrawal event.",
    indiaImpact: "No CDSCO authorization, India filing, official India price, procurement award, reimbursement decision, local biosimilar action, or India launch date for these products was reported or verified. EMA opinions do not create Indian authorization.",
    cost: "No official EU list price, negotiated reimbursement, tender value, biosimilar discount, India price, procurement figure, or cost-effectiveness result was reported in the captured EMA material.",
    nextMilestone: "European Commission decisions and final product information for Gevalka, Lifyorli, Sepalna, and Pebrilzo; product-specific assessment reports; any refiled trilaciclib application; national pricing and reimbursement decisions; and any CDSCO or India-access milestone.",
    verification: "Verified from EMA's 18 September 2026 CHMP meeting highlights, Gevalka and Sepalna positive-opinion pages, and the Zinmyleo withdrawal page. This record distinguishes positive opinions from final authorizations and an applicant withdrawal from a refusal, safety withdrawal, or final negative opinion.",
    source: "https://www.ema.europa.eu/en/news/meeting-highlights-committee-medicinal-products-human-use-chmp-14-17-september-2026",
    secondarySource: "https://www.ema.europa.eu/en/medicines/human/EPAR/zinmyleo"
  },
  {
    id: "who-childhood-cancer-market-strategy-2026",
    title: "WHO childhood-cancer medicines market-shaping strategy",
    short: "WHO paediatric oncology strategy",
    category: "Access / manufacturing / procurement",
    status: "systems",
    statusLabel: "WHO 2026-2030 strategy",
    geography: "Global, focused on low- and middle-income countries",
    date: "15 September 2026",
    cancer: "Childhood cancers",
    issue: "WHO and Global Platform partners launched a 2026-2030 market-shaping strategy to address concentrated supply, fragmented demand, shortages, quality assurance, affordability, and child-appropriate formulations for essential childhood-cancer medicines.",
    organization: "World Health Organization; St. Jude Children's Research Hospital; UNICEF; PAHO Strategic Fund; Global Platform for Access to Childhood Cancer Medicines",
    population: "Children with cancer in low- and middle-income countries, including patients served by the Global Platform's 12 current participating governments and future countries expected to join from 2027.",
    comparator: "Current fragmented procurement and an unstable supplier base; WHO's baseline across 51 hospitals in 12 countries found only about 45% of essential childhood-cancer medicines available and nearly half out of stock for at least one month in the prior year.",
    endpoint: "Implementation of ten linked market interventions, including a broader quality-assured supplier base, pooled demand and published forecasts, volume guarantees, regulatory reliance, nationally financed benefit packages, and possible voluntary licensing for newer therapies.",
    effect: "The strategy establishes a coordinated 2026-2030 implementation roadmap and reports that the Global Platform is already working with 12 governments. It does not report a new product prequalification, pooled-procurement award, medicine price, delivery volume, stockout reduction, or patient-survival outcome.",
    whyMatters: "Reliable supply and affordable, quality-assured formulations determine whether children can complete curative treatment. The strategy moves WHO's earlier prequalification invitation into a broader procurement and market-design plan, but impact depends on funded implementation and measurable country delivery.",
    whoAffected: "Children and families, paediatric oncology programs, governments, procurement agencies, medicine manufacturers, regulators, donors, and supply-chain partners in low- and middle-income countries.",
    decisionImpact: "Governments and partners can align forecasting, pooled purchasing, financing, and supplier incentives around the roadmap. It should not be represented as evidence that access, prices, stock continuity, or survival have already improved.",
    evidenceStrength: "High for the policy launch, baseline access findings, named interventions, and participating-country list because these are documented by WHO. Evidence of implementation effectiveness is not yet available.",
    limitations: "A strategy is not a procurement contract, regulatory approval, funded national benefit, or outcome evaluation. Intervention-level budgets, binding volume guarantees, supplier commitments, product prices, delivery schedules, country targets, and patient-level outcomes were not reported in the announcement.",
    indiaImpact: "India is relevant as a major generic-manufacturing and procurement market, but India is not among the 12 participating countries named by WHO. No India enrollment, manufacturer commitment, CDSCO reliance action, procurement award, official price, reimbursement change, or delivery milestone was verified.",
    cost: "No medicine price, pooled-procurement price, strategy budget, volume-guarantee amount, tender value, India reimbursement decision, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Published demand forecasts, named supplier and country commitments, prequalification decisions, pooled-procurement awards and prices, delivery and stockout metrics, additional countries joining from 2027, and any official India participation.",
    verification: "Verified from WHO's 15 September 2026 departmental update and linked 2026-2030 strategy. This is a new systems and access milestone that extends, but does not replace, the 4 September prequalification-invitation record.",
    source: "https://www.who.int/news/item/15-09-2026-new-strategy-to-build-a-healthier-market-for-childhood-cancer-medicines",
    secondarySource: "https://iris.who.int/handle/10665/383790"
  },
  {
    id: "gfh375-kras-g12d-phase1-phase2",
    title: "GFH375 oral KRAS G12D inhibitor",
    short: "GFH375 / VS-7375",
    category: "Peer-reviewed early-phase targeted therapy",
    status: "conference",
    statusLabel: "Phase I publication; Phase II conference update",
    geography: "China; multicenter Phase I/II program",
    date: "15 September 2026",
    cancer: "Previously treated KRAS G12D-mutant advanced solid tumors, including pancreatic ductal adenocarcinoma and NSCLC",
    issue: "Nature Medicine published first-in-human Phase I data for the oral KRAS G12D ON/OFF inhibitor GFH375, while GenFleet separately reported an expanded Phase II NSCLC cohort at IASLC WCLC 2026.",
    organization: "GenFleet Therapeutics; Shanghai Chest Hospital and participating China centers; Verastem Oncology holds development and commercialization rights outside China",
    population: "The peer-reviewed Phase I analysis included 74 heavily treated patients: 43 with pancreatic ductal adenocarcinoma, 16 with NSCLC, 10 with colorectal cancer, and five with other solid tumors. The separate WCLC Phase II update described 75 previously treated NSCLC patients at 600 mg once daily, with 71 evaluable for response.",
    comparator: "Single-arm treatment without a concurrent control. Outcomes cannot establish superiority over chemotherapy, another KRAS inhibitor, or standard molecularly guided care.",
    endpoint: "Phase I primary endpoints were safety, tolerability, maximum tolerated dose, and recommended Phase II dose; secondary endpoints included pharmacokinetics, response, duration, PFS, and OS. The WCLC expansion reported response, disease control, PFS, OS landmarks, and safety.",
    effect: "In the Phase I publication, confirmed ORR was 35.1% (13/37) in evaluable PDAC and 35.7% (5/14) in evaluable NSCLC; median PFS was 5.5 months in both groups, median OS was 9.9 months in PDAC and 13.4 months in NSCLC, and median response duration in PDAC was 5.6 months. In the separate sponsor-reported NSCLC expansion, confirmed ORR was 52.1%, disease control 93%, median PFS 8.3 months overall, and 12-month OS 77%; median OS was not reached.",
    whyMatters: "KRAS G12D is common in pancreatic, lung, and colorectal cancers and has lacked an approved mutation-specific oral inhibitor. Peer-reviewed human activity across two major tumor types and a larger NSCLC expansion support continued registrational development, while the evidence remains early and noncomparative.",
    whoAffected: "Patients with KRAS G12D-mutant advanced cancers, molecular-testing programs, thoracic and gastrointestinal oncologists, early-phase trial sites, regulators, payers, and developers of RAS-directed therapies.",
    decisionImpact: "Supports molecular screening and clinical-trial consideration where available. It should not change routine treatment, establish a preferred sequencing strategy, or be represented as an approval until randomized and registrational evidence is available.",
    evidenceStrength: "Moderate as an emerging signal: the Phase I dataset is peer reviewed with protocol and statistical materials, and the trial registry confirms the program. The larger NSCLC expansion is conference and sponsor reported, single arm, and not yet peer reviewed in the captured sources.",
    limitations: "China-only, open-label, nonrandomized cohorts; small tumor-specific Phase I denominators; no control arm; response estimates are vulnerable to selection and follow-up effects; confidence intervals were not reported in the captured abstract; the Phase I and WCLC cohorts are distinct and should not be pooled; randomized survival benefit and patient-reported outcomes are unknown.",
    indiaImpact: "No India trial site, CDSCO authorization, official India price, reimbursement, procurement, named-patient access program, or India launch date for GFH375 or VS-7375 was reported or verified. KRAS G12D testing availability and cost would also affect future access.",
    cost: "Investigational therapy; no official commercial price, India price, molecular-testing price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Peer-reviewed Phase II NSCLC results, mature duration and survival follow-up, randomized Kylin-Flight 01 and registration-directed TARGET-D 202 results, broader geographic validation, regulatory submissions and decisions, and any official India trial or access milestone.",
    verification: "Verified from the 15 September 2026 Nature Medicine publication, ClinicalTrials.gov NCT06500676, and GenFleet's WCLC Phase II release. One treatment-related grade 5 septic-shock event and Grade 3 or higher treatment-related adverse events in 36.5% were reported in Phase I; the WCLC update reported greater Grade 3 or higher hepatotoxicity when checkpoint-inhibitor exposure occurred within 90 days (16.7% versus 0%).",
    source: "https://www.nature.com/articles/s41591-026-04559-4",
    secondarySource: "https://clinicaltrials.gov/study/NCT06500676"
  },
  {
    id: "wclc2026-preserve003-gotistobart-os",
    title: "PRESERVE-003 gotistobart survival update",
    short: "PRESERVE-003",
    category: "Conference-only Phase III development signal",
    status: "conference",
    statusLabel: "Positive non-pivotal Stage 1 OS",
    geography: "Global randomized trial; presented at IASLC WCLC 2026 in Seoul",
    date: "15 September 2026",
    cancer: "Metastatic squamous NSCLC after PD-(L)1 inhibitor and platinum chemotherapy",
    issue: "Updated overall-survival data from the non-pivotal Stage 1 dose-selection portion of PRESERVE-003 compared investigational anti-CTLA-4 antibody gotistobart with docetaxel.",
    organization: "BioNTech; OncoC4; PRESERVE-003 investigators; IASLC WCLC 2026",
    population: "87 patients were randomized: 45 to gotistobart and 42 to docetaxel. Median follow-up was 25.4 months at the 17 July 2026 cutoff.",
    comparator: "Gotistobart 6 mg/kg with two 10 mg/kg loading doses versus docetaxel 75 mg/m2 in the second-line or later setting.",
    endpoint: "Overall survival in non-pivotal Stage 1; the ongoing pivotal Stage 2 portion has overall survival as its primary endpoint.",
    effect: "Median OS was 18.5 versus 10.0 months (HR 0.56; nominal p=0.0295). Grade 3 or higher treatment-related adverse events occurred in 44.4% versus 48.8%, and no new safety signal was reported.",
    whyMatters: "The randomized survival signal is clinically meaningful in a setting with limited options after immunotherapy and chemotherapy, but it comes from a small, non-pivotal dose-selection stage and requires confirmation in the ongoing pivotal cohort.",
    whoAffected: "Patients with previously treated metastatic squamous NSCLC, thoracic oncologists, trial sites, regulators, payers, and developers of CTLA-4-directed immunotherapy.",
    decisionImpact: "Supports continued pivotal development and trial consideration, but does not establish approval, a new standard of care, or a definitive survival advantage until the pivotal Stage 2 result is available.",
    evidenceStrength: "Moderate: randomized survival data from an officially reported Phase III program, cross-checked by IASLC and the sponsor, but only 87 patients contributed to a non-pivotal Stage 1 analysis and the p-value was nominal.",
    limitations: "Conference and sponsor-release update; open-label design; small dose-selection stage; nominal statistical test; no confidence interval was reported in the captured official release; full subgroup, quality-of-life, subsequent-therapy, and peer-reviewed OS analyses were unavailable.",
    indiaImpact: "No India-specific outcome, confirmed India trial site, CDSCO authorization for gotistobart, official India price, reimbursement, procurement, access program, or launch date was reported or verified.",
    cost: "Investigational therapy; no official commercial price, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "Pivotal Stage 2 OS result, peer-reviewed publication, mature safety and quality-of-life analyses, regulatory submissions and decisions, and any CDSCO or India-access milestone.",
    verification: "Verified from IASLC's official WCLC release, BioNTech and OncoC4's 14 September release, and ClinicalTrials.gov NCT05671510. The record explicitly distinguishes non-pivotal Stage 1 from the ongoing pivotal portion.",
    source: "https://www.iaslc.org/iaslc-news/press-release/investigational-immunotherapy-nearly-doubles-overall-survival-compared",
    secondarySource: "https://clinicaltrials.gov/study/NCT05671510"
  },
  {
    id: "wclc2026-braf-class23-ici-outcomes",
    title: "Class II and III BRAF NSCLC immunotherapy outcomes",
    short: "BRAF class II/III NSCLC",
    category: "Biomarker / retrospective outcomes",
    status: "conference",
    statusLabel: "Conference-only retrospective signal",
    geography: "Multicenter Europe and United States cohorts; presented in Seoul",
    date: "15 September 2026",
    cancer: "Metastatic NSCLC with class II or class III BRAF alterations",
    issue: "A retrospective multicenter analysis evaluated clinicopathologic and genomic differences and first-line immune-checkpoint-inhibitor outcomes in less-defined non-V600 BRAF classes.",
    organization: "Memorial Sloan Kettering Cancer Center; Dana-Farber Cancer Institute; 15 academic centers; IASLC WCLC 2026 investigators",
    population: "The genomic cohort included 15,212 tested patients, with 247 class II and 225 class III BRAF alterations. The immunotherapy cohort included 256 patients whose only oncogenic driver was class II or III BRAF.",
    comparator: "Class III versus class II BRAF-altered NSCLC treated with first-line immune checkpoint inhibition with or without chemotherapy; not a randomized treatment comparison.",
    endpoint: "Objective response, progression-free survival, overall survival, clinicopathologic features, and co-mutation patterns.",
    effect: "ORR was 47% versus 52% (p=0.45), median PFS 5.8 versus 10.0 months (HR 1.26; p=0.10), and median OS 12.7 versus 20.5 months (HR 1.47; p=0.01) for class III versus class II. STK11, KEAP1, and SMARCA4 co-mutations were associated with worse outcomes.",
    whyMatters: "Patients with non-V600 BRAF alterations lack approved class-specific targeted options. Separating class II from class III and reporting co-mutations may improve prognosis discussions, molecular stratification, and future trial design, but does not prove a predictive treatment effect.",
    whoAffected: "Patients with metastatic non-V600 BRAF NSCLC, molecular pathologists, thoracic oncologists, genomic-testing programs, and sponsors designing biomarker-stratified trials.",
    decisionImpact: "Supports more granular BRAF and co-mutation reporting and trial stratification. It should not be used to withhold immunotherapy or claim that one regimen is superior because treatment was not randomized and residual confounding is likely.",
    evidenceStrength: "Moderate for prognostic association because the dataset is large and multicenter; low for predictive treatment inference because the analysis is retrospective, nonrandomized, and conference-only.",
    limitations: "Retrospective selection, heterogeneous ICI regimens and centers, potential treatment and testing confounding, no randomized interaction test, no confidence intervals reported in the captured release, and no peer-reviewed full report captured.",
    indiaImpact: "Broad genomic profiling can distinguish BRAF classes and co-mutations in India, but no India cohort, India-specific outcome, CDSCO treatment action, official testing price, reimbursement, procurement, or access milestone was reported.",
    cost: "No official molecular-testing cost, treatment cost, India reimbursement decision, procurement figure, or cost-effectiveness analysis was reported.",
    nextMilestone: "Peer-reviewed publication with adjusted analyses and confidence intervals, prospective validation, biomarker-treatment interaction testing, class-specific trials, and India-representative genomic data.",
    verification: "Verified from IASLC's official WCLC release. The release reports the cohort sizes, outcome estimates, and co-mutation associations; treatment-predictive conclusions are explicitly not inferred.",
    source: "https://www.iaslc.org/iaslc-news/press-release/study-identifies-distinct-outcomes-and-genomic-features-nsclc-class-ii-and",
    secondarySource: "https://wclc.iaslc.org/virtual-delegate-bag-2026/"
  },
  {
    id: "wclc2026-sqcc-tumor-budding-grade",
    title: "IASLC tumor-budding grade validation in lung SqCC",
    short: "Tumor-budding grade",
    category: "Pathology / prognostic biomarker",
    status: "conference",
    statusLabel: "Conference-only validation",
    geography: "Republic of Korea single-center cohort; presented in Seoul",
    date: "15 September 2026",
    cancer: "Resected lung squamous cell carcinoma",
    issue: "Investigators independently evaluated the 2025 IASLC two-tier tumor-budding grading system and explored whether grade identified patients more likely to benefit from adjuvant chemotherapy.",
    organization: "Yonsei University Medical Center investigators; International Association for the Study of Lung Cancer",
    population: "585 consecutive patients who underwent curative-intent upfront resection from 2015 through 2022; 520 were low grade and 65 high grade. Exploratory genomic profiling used a case-matched subset of 100.",
    comparator: "High- versus low-tumor-budding grade; exploratory adjuvant-chemotherapy outcomes within pathologic stage IB-III disease.",
    endpoint: "Overall and disease-free survival, association with adjuvant chemotherapy outcomes, and exploratory genomic differences.",
    effect: "High grade was independently associated with worse overall and disease-free survival. Across stage IB-III there was no overall DFS benefit from adjuvant chemotherapy; the high-grade subgroup showed a clinically meaningful trend toward benefit, while low-grade patients did not. Effect sizes and confidence intervals were not reported in the IASLC release.",
    whyMatters: "A reproducible morphology-based grade could improve prognostic reporting and help target adjuvant-treatment research in resected lung SqCC without requiring an expensive assay, but prospective evidence is needed before treatment selection changes.",
    whoAffected: "Patients with resected lung SqCC, thoracic pathologists and surgeons, medical oncologists, multidisciplinary tumor boards, and guideline groups.",
    decisionImpact: "Supports pathology standardization and prospective stratification. It should not currently determine adjuvant chemotherapy because the treatment analysis was retrospective, exploratory, and underpowered in the 65-patient high-grade group.",
    evidenceStrength: "Moderate for independent prognostic validation in a consecutive cohort; low for predictive chemotherapy selection because the evidence is retrospective and exploratory.",
    limitations: "Single-center retrospective study; only 65 high-grade tumors; treatment was not randomized by grade; effect estimates and confidence intervals were absent from the captured release; no prospective multicenter or interobserver-reproducibility validation was reported.",
    indiaImpact: "The approach may be feasible in Indian pathology services if definitions and reproducibility are validated, but no India cohort, guideline adoption, training standard, reimbursement, test price, or treatment-selection pathway was verified.",
    cost: "Not applicable as a medicine price. No implementation-cost, pathology-workload, reimbursement, or cost-effectiveness analysis was reported.",
    nextMilestone: "Prospective multicenter validation, reproducibility studies, full adjusted effect estimates, randomized or prospectively stratified adjuvant evidence, guideline review, and validation in diverse populations including India.",
    verification: "Verified from IASLC's official WCLC release and conference abstract resources. The chemotherapy finding is labeled as an exploratory trend rather than a proven predictive effect.",
    source: "https://www.iaslc.org/iaslc-news/press-release/iaslc-tumor-budding-grade-identifies-high-risk-patients-resected-lung",
    secondarySource: "https://wclc.iaslc.org/virtual-delegate-bag-2026/"
  },
  {
    id: "wclc2026-brelt3-mobile-ldct",
    title: "BRELT3 mobile lung-cancer screening in Brazil",
    short: "BRELT3 mobile LDCT",
    category: "Screening / care delivery / equity",
    status: "conference",
    statusLabel: "Prospective observational implementation signal",
    geography: "Four cities in Northeast Brazil",
    date: "15 September 2026",
    cancer: "Lung cancer screening",
    issue: "BRELT3 evaluated a mobile low-dose CT unit and community-health-worker outreach for reaching high-risk and socially vulnerable populations in resource-limited settings.",
    organization: "ProPulmao Institute and BRELT3 investigators; IASLC WCLC 2026",
    population: "Of 5,223 potential participants identified, 2,018 eligible adults aged 50-80 who were current or former smokers underwent LDCT from 2023 through 2025; 87% self-identified as non-White and 64% had primary-level education.",
    comparator: "No concurrent control group. Recruitment through trained community health workers was descriptively compared with media and other recruitment routes.",
    endpoint: "Screening reach, Lung-RADS findings, biopsy completion, cancers detected, stage and treatment, and contribution of community health workers.",
    effect: "Lung-RADS 3 or 4 findings occurred in 283 participants; biopsy was indicated for 46, performed in 34, and 19 lung cancers were diagnosed (0.94% of those screened). Seven were advanced stage and seven underwent surgery. Community health workers recruited 894 participants (44.3%) and nearly 60% of rural participants.",
    whyMatters: "Mobile imaging plus community outreach may extend screening to populations usually missed by facility-based programs. The findings also expose diagnostic follow-through gaps because not every indicated biopsy was completed and several cancers were already advanced.",
    whoAffected: "High-risk adults in underserved and rural communities, primary-care and community-health workers, radiology and thoracic programs, public-health planners, and payers considering organized screening.",
    decisionImpact: "Supports implementation studies and locally designed outreach pathways, but does not establish mortality benefit, cost-effectiveness, or generalizability to India or other settings without a controlled comparison and longer follow-up.",
    evidenceStrength: "Moderate for feasibility and reach because the cohort was prospective and included 2,018 screened participants; low for comparative effectiveness because the study was single-arm and observational.",
    limitations: "Conference-only initial results; no control group; selection and referral bias; incomplete biopsy completion; no interval-cancer, false-positive, mortality, quality-of-life, cost, or long-term adherence analysis; outcomes may depend on Brazil's local community-health infrastructure.",
    indiaImpact: "Mobile LDCT and community-health-worker outreach are relevant to India's geographic access barriers, but no India implementation study, eligibility standard, national screening recommendation, reimbursement, procurement, official price, or capacity assessment was verified.",
    cost: "No mobile-unit capital cost, per-person screening cost, biopsy cost, cost-effectiveness result, India price, reimbursement decision, or procurement figure was reported.",
    nextMilestone: "Longer follow-up, biopsy-completion and stage-shift outcomes, interval cancers and mortality, false-positive harms, full economic evaluation, controlled implementation comparisons, and prospective India feasibility evidence.",
    verification: "Verified from IASLC's official WCLC release and cross-checked against earlier BRELT3 protocol and congress reports. The record represents feasibility and equity evidence, not proof of mortality reduction.",
    source: "https://www.iaslc.org/iaslc-news/press-release/mobile-ct-lung-cancer-screening-expands-access-underserved-populations",
    secondarySource: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12147508/"
  },
  {
    id: "wclc2026-destiny-lung04",
    title: "DESTINY-Lung04 first-line trastuzumab deruxtecan",
    short: "DESTINY-Lung04",
    category: "Conference-only Phase III treatment strategy",
    status: "conference",
    statusLabel: "Positive Phase III; OS unresolved",
    geography: "Global randomized trial; presented in Seoul, Republic of Korea",
    date: "14 September 2026",
    cancer: "Unresectable locally advanced or metastatic HER2-mutant non-squamous NSCLC",
    issue: "First-line trastuzumab deruxtecan (T-DXd/Enhertu) was compared with pembrolizumab plus platinum-pemetrexed chemotherapy in the Phase III DESTINY-Lung04 trial.",
    organization: "AstraZeneca and Daiichi Sankyo; DESTINY-Lung04 investigators; IASLC WCLC 2026",
    population: "454 treatment-naive patients with HER2 exon 19 or exon 20 mutations were randomized 1:1.",
    comparator: "T-DXd 5.4 mg/kg intravenously every three weeks versus pembrolizumab plus platinum chemotherapy and pemetrexed.",
    endpoint: "Primary endpoint was blinded-independent-central-review progression-free survival; overall survival, response, duration of response, and safety were secondary endpoints.",
    effect: "Median PFS was 14.3 versus 8.3 months (HR 0.63; 95% CI 0.50-0.79; p<0.0001), with ORR 70.0% versus 44.5%. Median OS was 29.3 versus 33.1 months (HR 1.15; 95% CI 0.88-1.52), with interpretation limited by imbalanced subsequent HER2-directed and immunotherapy use.",
    whyMatters: "This is the first global randomized Phase III evidence that a HER2-directed therapy can improve first-line disease control over pembrolizumab plus chemotherapy in HER2-mutant NSCLC, but the non-favorable immature OS estimate and pulmonary toxicity require careful interpretation.",
    whoAffected: "Patients with advanced HER2-mutant NSCLC, thoracic oncologists, molecular-testing programs, infusion services, regulators, payers, and manufacturers planning first-line sequencing.",
    decisionImpact: "The data can support regulatory filings and first-line sequencing discussions, but should not be represented as a new approval or definitive survival advantage.",
    evidenceStrength: "High for the randomized PFS result and reported confidence interval; moderate for treatment-changing interpretation because the result is conference-only, OS is not improved, and subsequent therapy was imbalanced.",
    limitations: "Conference presentation and official releases rather than a peer-reviewed full report; open-label design; OS was immature and numerically lower with T-DXd; quality-of-life, full subgroup, and complete safety tables were not captured in the public release.",
    indiaImpact: "HER2 testing and T-DXd delivery are relevant to India, but no CDSCO first-line HER2-mutant NSCLC authorization, India launch date, official India price, reimbursement, procurement, or India-specific outcome was verified.",
    cost: "No official price for this first-line indication, India reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Peer-reviewed publication, mature OS and patient-reported outcomes, regulatory submissions and decisions, detailed ILD management data, and any CDSCO or India-access milestone.",
    verification: "Verified from the IASLC WCLC result release and AstraZeneca's 14 September 2026 sponsor release. Adjudicated drug-related ILD/pneumonitis occurred in 20.8% with T-DXd versus 2.3% with the comparator; Grade 3 or higher drug-related adverse events occurred in 34.1% versus 33.6%.",
    source: "https://www.iaslc.org/iaslc-news/press-release/phase-3-destiny-lung04-trial-shows-first-line-trastuzumab-deruxtecan",
    secondarySource: "https://www.astrazeneca.com/media-centre/press-releases/2026/enhertu-in-DESTINY-Lung04-Phase-iii-trial.html"
  },
  {
    id: "wclc2026-rezilient3-zipalertinib",
    title: "REZILIENT3 zipalertinib plus chemotherapy",
    short: "REZILIENT3",
    category: "Regulatory filing / Phase III treatment strategy",
    status: "regulatory",
    statusLabel: "Rolling US NDA initiated under RTOR",
    geography: "Global randomized trial; United States rolling submission",
    date: "1 October 2026",
    cancer: "Previously untreated advanced EGFR exon 20 insertion-positive non-squamous NSCLC",
    issue: "The Phase III REZILIENT3 trial tested first-line zipalertinib plus platinum-pemetrexed chemotherapy against chemotherapy alone. Cullinan reported that, after agreement with FDA, a rolling US NDA submission was initiated under Real-Time Oncology Review and is expected to be completed by year-end 2026.",
    organization: "Taiho Pharmaceutical, Taiho Oncology, Cullinan Therapeutics, and REZILIENT3 investigators",
    population: "279 patients were randomized after a six-patient safety lead-in; untreated asymptomatic brain metastases up to 2 cm were permitted.",
    comparator: "Zipalertinib 100 mg twice daily plus platinum-pemetrexed versus chemotherapy alone, with crossover permitted after progression.",
    endpoint: "Primary endpoint was blinded-independent-central-review PFS; response, duration, OS, and safety were secondary or exploratory endpoints.",
    effect: "Median PFS was 14.5 versus 8.5 months (HR 0.50; 95% CI 0.34-0.73; p=0.00015); ORR was 65.0% versus 40.3%. At 30% OS maturity, HR for death was 0.72 (95% CI 0.42-1.23).",
    whyMatters: "The result could add a targeted first-line option in a molecularly defined group with limited evidence beyond amivantamab-based treatment, while the immature OS and substantial added toxicity remain important.",
    whoAffected: "Patients with EGFR exon 20 insertion-positive NSCLC, molecular laboratories, thoracic oncologists, regulators, payers, and trial sponsors.",
    decisionImpact: "Moves the first-line program into active US regulatory submission and supports sequencing evaluation, including for patients with brain metastases, but does not establish a complete or accepted NDA, approval, OS benefit, or superiority over other targeted regimens.",
    evidenceStrength: "High for randomized PFS; moderate for practice-changing interpretation because the evidence is conference-only and OS is immature.",
    limitations: "Open-label trial; crossover can complicate OS; only 30% OS maturity; no head-to-head comparison with amivantamab-based therapy; full quality-of-life and subgroup data were not available in the captured releases. The rolling NDA is not yet complete, accepted, or approved, and FDA's RTOR participation does not predict the review outcome.",
    indiaImpact: "No CDSCO authorization for this regimen, India trial outcome, official India price, reimbursement, procurement, or launch date was reported or verified.",
    cost: "Investigational first-line regimen; no official price, India reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "Completion of the rolling NDA by the sponsor's year-end 2026 target, FDA filing acceptance and review classification, OS maturation, peer-reviewed publication, regulatory decision, cross-regimen sequencing evidence, and any India filing or access milestone.",
    verification: "Updated from Cullinan's 1 October 2026 official release and cross-checked against the prior IASLC/Taiho results and ClinicalTrials.gov NCT05973773. The first-line rolling submission is separate from the accepted later-line monotherapy NDA with a 27 February 2027 PDUFA date. Zipalertinib remains investigational and unapproved.",
    source: "https://investors.cullinantherapeutics.com/news-releases/news-release-details/new-drug-application-submission-initiated-zipalertinib-plus",
    secondarySource: "https://www.iaslc.org/iaslc-news/press-release/zipalertinib-plus-chemotherapy-significantly-extends-progression-free"
  },
  {
    id: "wclc2026-harmoni2-os",
    title: "HARMONi-2 ivonescimab overall-survival update",
    short: "HARMONi-2 OS",
    category: "Conference-only Phase III survival update",
    status: "conference",
    statusLabel: "Positive interim OS; China-only trial",
    geography: "China; presented in Seoul, Republic of Korea",
    date: "13 September 2026",
    cancer: "Treatment-naive PD-L1-positive advanced NSCLC without EGFR or ALK alterations",
    issue: "A prespecified interim analysis of HARMONi-2 compared ivonescimab, a PD-1/VEGF bispecific antibody, with pembrolizumab monotherapy.",
    organization: "Akeso Biopharma; HARMONi-2 investigators; IASLC WCLC 2026",
    population: "398 patients enrolled at centers in China with PD-L1 TPS of at least 1%; 198 received ivonescimab and 200 pembrolizumab.",
    comparator: "Ivonescimab 20 mg/kg versus pembrolizumab 200 mg every three weeks.",
    endpoint: "Overall survival was a key secondary endpoint after the previously positive blinded-review PFS primary analysis.",
    effect: "Median OS was 30.8 versus 22.6 months (HR 0.73; 95% CI 0.57-0.95; p=0.009). The OS HR was 0.85 (95% CI 0.61-1.18) for PD-L1 TPS 1-49% and 0.58 (95% CI 0.38-0.89) for TPS at least 50%.",
    whyMatters: "A chemotherapy-free PD-1/VEGF bispecific showing a randomized OS advantage over pembrolizumab could alter first-line immunotherapy competition, but external validity beyond China and subgroup uncertainty remain central.",
    whoAffected: "Patients with PD-L1-positive advanced NSCLC, thoracic oncologists, regulators, payers, and developers of PD-(L)1/VEGF combinations.",
    decisionImpact: "Strengthens the evidence for ivonescimab in its China-approved setting and may inform global development, but should not be generalized as a global approval or as definitive benefit in every PD-L1 subgroup.",
    evidenceStrength: "High for the randomized prespecified interim OS analysis; moderate for global applicability because all patients were enrolled in China and some subgroup confidence intervals crossed one.",
    limitations: "Conference-only OS update; China-only population; key subgroup estimates remain uncertain; no direct evidence against chemo-immunotherapy; full long-term safety, quality-of-life, and global regulatory data were not available.",
    indiaImpact: "No CDSCO authorization, India trial site result, official India price, reimbursement, procurement, or launch date for ivonescimab was verified.",
    cost: "No official India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Peer-reviewed OS publication, mature subgroup and safety analyses, global trial readouts, regulatory decisions outside China, and any India filing or access announcement.",
    verification: "Verified from the IASLC result release and the peer-reviewed HARMONi-2 PFS publication/registry record NCT05499390. Serious treatment-related adverse events were 29.9% with ivonescimab versus 21.6% with pembrolizumab.",
    source: "https://www.iaslc.org/iaslc-news/press-release/late-breaking-harmoni-2-analysis-shows-ivonescimab-significantly-improves",
    secondarySource: "https://pubmed.ncbi.nlm.nih.gov/40057343/"
  },
  {
    id: "wclc2026-maverick-pci",
    title: "MAVERICK MRI surveillance versus prophylactic cranial irradiation",
    short: "MAVERICK",
    category: "Radiotherapy de-escalation / supportive care",
    status: "conference",
    statusLabel: "Positive cognitive endpoint; final OS pending",
    geography: "International SWOG/NCTN trial; presented in Seoul, Republic of Korea",
    date: "13 September 2026",
    cancer: "Limited-stage or extensive-stage small-cell lung cancer after initial therapy",
    issue: "Phase III SWOG S1827 MAVERICK tested scheduled brain MRI surveillance alone against MRI surveillance plus prophylactic cranial irradiation (PCI).",
    organization: "SWOG Cancer Research Network, US National Clinical Trials Network, and MAVERICK investigators",
    population: "304 patients who had completed initial therapy and had no brain metastases on baseline MRI.",
    comparator: "Brain MRI every three months in year one and every six months in year two, with or without PCI 25 Gy in 10 fractions.",
    endpoint: "Reported primary endpoint was cognitive failure-free survival; preliminary OS, brain-metastasis-free survival, and toxicity were also reported.",
    effect: "MRI surveillance alone improved cognitive failure-free survival (HR 0.60; 90% CI 0.46-0.78; p=0.001). Preliminary OS showed no apparent difference (HR 0.90; 90% CI 0.67-1.20), and brain-metastasis-free survival was not significantly different (HR 1.25; 90% CI 0.95-1.66).",
    whyMatters: "Avoiding preventive brain radiation may preserve cognition and reduce serious toxicity without an early survival penalty, directly affecting post-treatment SCLC care. Adoption depends on reliable serial MRI access and final OS.",
    whoAffected: "Patients with limited- or extensive-stage SCLC after response to initial therapy, radiation and medical oncologists, radiology services, caregivers, and health systems able to deliver close MRI surveillance.",
    decisionImpact: "Supports discussion of MRI surveillance as an alternative to PCI, while final survival evidence and local MRI capacity should remain explicit in shared decision-making.",
    evidenceStrength: "High for randomized cognitive and toxicity outcomes; moderate for definitive de-escalation because only 304 patients were reported and the OS analysis is preliminary.",
    limitations: "Conference-only result; final OS is planned after 190 deaths; 90% rather than 95% confidence intervals were reported; implementation assumes timely repeated MRI and salvage treatment access.",
    indiaImpact: "The result is clinically relevant in India, but no India enrollment, guideline change, reimbursement, standardized MRI-surveillance pathway, or comparative India cost analysis was verified. MRI availability and out-of-pocket cost may constrain adoption.",
    cost: "No official comparative cost or India reimbursement analysis was reported; repeated MRI and salvage-treatment costs must be weighed against PCI delivery and toxicity.",
    nextMilestone: "Final OS after 190 deaths, peer-reviewed publication, guideline responses, quality-of-life detail, and implementation evidence in settings with constrained MRI access.",
    verification: "Verified from IASLC's WCLC result release, the SWOG S1827 trial page, and ClinicalTrials.gov NCT04155034. Grade 3-5 treatment-related adverse events were 0.8% with MRI alone versus 7.9% with MRI plus PCI; one grade 5 encephalopathy occurred with PCI.",
    source: "https://www.iaslc.org/iaslc-news/press-release/phase-iii-maverick-trial-supports-brain-mri-surveillance-alone-standard",
    secondarySource: "https://clinicaltrials.gov/study/NCT04155034"
  },
  {
    id: "wclc2026-taishan302-tampeli",
    title: "TAISHAN-302 tambotatug pelitecan versus topotecan",
    short: "TAISHAN-302",
    category: "Conference-only Phase III ADC evidence",
    status: "conference",
    statusLabel: "Positive Phase III OS",
    geography: "Randomized trial; presented in Seoul, Republic of Korea",
    date: "13 September 2026",
    cancer: "Relapsed small-cell lung cancer after first-line therapy",
    issue: "TAISHAN-302 compared the investigational anti-B7-H3 antibody-drug conjugate tambotatug pelitecan (Tam-Peli/YL201) with topotecan.",
    organization: "MediLink Therapeutics and TAISHAN-302 investigators",
    population: "451 patients were randomized 1:1; prespecified subgroups included brain metastases, liver metastases, and chemotherapy-free interval under 90 days.",
    comparator: "Tam-Peli 2.0 mg/kg intravenously every three weeks versus topotecan.",
    endpoint: "Primary endpoint was OS; PFS, response, and safety were key secondary endpoints.",
    effect: "Median OS was 13.3 versus 9.4 months (HR 0.46; 95% CI 0.35-0.62; p<0.0001); median PFS was 7.4 versus 2.8 months (HR 0.29; 95% CI 0.23-0.37; p<0.0001); ORR was 59.1% versus 9.7%.",
    whyMatters: "A large randomized survival gain in relapsed SCLC could create a new second-line ADC option and intensify competition among B7-H3 programs.",
    whoAffected: "Patients with relapsed SCLC, thoracic oncologists, infusion centers, regulators, payers, and ADC developers.",
    decisionImpact: "Supports regulatory development and trial/planning decisions, but does not establish approval or comparative superiority over other new SCLC agents.",
    evidenceStrength: "High for the randomized OS and PFS results; moderate for immediate practice interpretation because evidence remains conference-only and regulatory review is pending.",
    limitations: "Open-label conference report; full geographic distribution, patient-reported outcomes, long-term safety, post-progression therapy, and peer-reviewed analysis were not available in the captured source.",
    indiaImpact: "No CDSCO authorization, verified India enrollment, official India price, reimbursement, procurement, access program, or launch date was reported.",
    cost: "Investigational ADC; no official commercial price, India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "Peer-reviewed publication, regulatory filings and decisions, longer follow-up, detailed ILD monitoring, and any India trial or access milestone.",
    verification: "Verified from IASLC's official WCLC release and ClinicalTrials.gov NCT06612151. Grade 3 or higher treatment-related adverse events occurred in 46.4% with Tam-Peli versus 74.7% with topotecan; treatment-emergent ILD/pneumonitis occurred in 4.9% versus 1.4%.",
    source: "https://www.iaslc.org/iaslc-news/press-release/phase-iii-taishan-302-trial-shows-tam-peli-significantly-improves-survival",
    secondarySource: "https://clinicaltrials.gov/study/NCT06612151"
  },
  {
    id: "wclc2026-artemis008-risrez",
    title: "ARTEMIS-008 risvutatug rezetecan versus topotecan",
    short: "ARTEMIS-008",
    category: "Conference-only Phase III ADC evidence",
    status: "conference",
    statusLabel: "Positive Phase III OS; China-only trial",
    geography: "China; presented in Seoul, Republic of Korea",
    date: "13 September 2026",
    cancer: "Relapsed small-cell lung cancer after platinum-based chemotherapy",
    issue: "ARTEMIS-008 compared risvutatug rezetecan (Ris-Rez), a B7-H3-directed ADC, with topotecan.",
    organization: "Hansoh Pharma, GSK, and ARTEMIS-008 investigators",
    population: "461 patients in China were randomized 1:1; more than 80% had previously received a PD-(L)1 inhibitor.",
    comparator: "Ris-Rez 8.0 mg/kg every three weeks versus topotecan 1.2 mg/m2 on days 1-5 every three weeks.",
    endpoint: "Primary endpoint was OS; PFS, response, disease control, and safety were key secondary endpoints.",
    effect: "Median OS was 18.5 versus 10.3 months (HR 0.46; 95% CI 0.35-0.62; p<0.0001); median PFS was 7.2 versus 3.0 months (HR 0.33; 95% CI 0.25-0.42); ORR was 58.3% versus 12.6%.",
    whyMatters: "This second positive Phase III B7-H3 ADC result in the same relapsed-SCLC setting reinforces the target while creating a need for careful cross-program differentiation without indirect superiority claims.",
    whoAffected: "Patients with relapsed SCLC, thoracic oncologists, regulators, payers, and B7-H3 ADC developers.",
    decisionImpact: "Supports regulatory development and informs the emerging B7-H3 class, but should not be used for direct comparison with Tam-Peli because the trials were separate.",
    evidenceStrength: "High for randomized OS and PFS in the studied China population; moderate for global applicability and immediate practice change because the evidence is conference-only and approval is pending.",
    limitations: "China-only open-label trial; no head-to-head comparison with other B7-H3 ADCs; full long-term safety, quality-of-life, subgroup, and post-progression data were not available in the captured release.",
    indiaImpact: "No CDSCO authorization, India enrollment, official India price, reimbursement, procurement, access program, or launch date was verified.",
    cost: "Investigational ADC; no official commercial or India price, reimbursement decision, procurement figure, or cost-effectiveness result was reported.",
    nextMilestone: "Peer-reviewed publication, regulatory filings and decisions inside and outside China, global-development data, and any India trial or access milestone.",
    verification: "Verified from IASLC's WCLC release, GSK's official topline context, and ClinicalTrials.gov NCT06498479. Grade 3 or higher treatment-related adverse events occurred in 60.9% with Ris-Rez versus 78.2% with topotecan, mainly hematologic.",
    source: "https://www.iaslc.org/iaslc-news/press-release/phase-iii-artemis-008-trial-shows-risvutatug-rezetecan-significantly",
    secondarySource: "https://clinicaltrials.gov/study/NCT06498479"
  },
  {
    id: "wclc2026-evoke03-negative",
    title: "EVOKE-03 sacituzumab govitecan plus pembrolizumab",
    short: "EVOKE-03 negative",
    category: "Negative Phase III evidence",
    status: "negative",
    statusLabel: "Primary endpoints not met",
    geography: "Global randomized trial; presented in Seoul, Republic of Korea",
    date: "13 September 2026",
    cancer: "Previously untreated PD-L1-high metastatic NSCLC without EGFR, ALK, or ROS1 alterations",
    issue: "EVOKE-03/KEYNOTE-D46 tested sacituzumab govitecan plus pembrolizumab versus pembrolizumab alone in tumors with PD-L1 TPS at least 50%.",
    organization: "Gilead Sciences, Merck & Co., and EVOKE-03 investigators",
    population: "620 patients with untreated metastatic NSCLC and PD-L1 TPS at least 50% were randomized.",
    comparator: "Sacituzumab govitecan 10 mg/kg on days 1 and 8 plus pembrolizumab 200 mg every 21 days versus pembrolizumab alone.",
    endpoint: "Dual primary endpoints were blinded-review PFS and OS.",
    effect: "Median PFS was 11.8 versus 7.7 months (HR 0.81; 95% CI 0.66-1.00; p=0.0252), but the prespecified significance threshold was not met. Interim median OS was 21.5 versus 22.8 months (HR 1.07; 95% CI 0.85-1.35; p=0.7155).",
    whyMatters: "The negative result prevents a higher response rate and numerical PFS difference from being mistaken for established first-line benefit and informs whether Trop-2 ADC combinations should advance in PD-L1-high disease.",
    whoAffected: "Patients with PD-L1-high metastatic NSCLC, thoracic oncologists, regulators, payers, Gilead and Merck, and investigators designing ADC-immunotherapy combinations.",
    decisionImpact: "Does not support replacing pembrolizumab monotherapy with the combination in this population based on current evidence; further analyses may affect development strategy.",
    evidenceStrength: "High for the randomized negative primary-endpoint result; OS remains interim.",
    limitations: "Conference-only primary report; OS follow-up is incomplete; biomarker and subgroup analyses were not fully available; lack of statistical significance should not be reframed as benefit from numerical PFS or response differences.",
    indiaImpact: "No India-specific outcome, CDSCO indication change, price, reimbursement, procurement, or access milestone was reported or verified.",
    cost: "No comparative cost-effectiveness or official India regimen-price analysis was reported; adding an ADC would increase treatment and toxicity-management burden without established primary-endpoint benefit.",
    nextMilestone: "Mature OS, peer-reviewed publication, biomarker/subgroup analyses, sponsor development decisions, and any regulatory communication.",
    verification: "Verified from IASLC's WCLC release, the official Gilead/Merck study update, and ClinicalTrials.gov NCT05609968. Grade 3 or higher treatment-related adverse events were 55.7% with the combination versus 16.5% with pembrolizumab.",
    source: "https://www.iaslc.org/iaslc-news/press-release/sacituzumab-govitecan-plus-pembrolizumab-does-not-meet-primary-endpoints",
    secondarySource: "https://clinicaltrials.gov/study/NCT05609968"
  },
  {
    id: "wclc2026-lonestar-negative",
    title: "LONESTAR local consolidative therapy after dual immunotherapy",
    short: "LONESTAR negative",
    category: "Negative Phase III multimodality evidence",
    status: "negative",
    statusLabel: "No OS or PFS benefit",
    geography: "United States; single-center randomized trial presented in Seoul",
    date: "12 September 2026",
    cancer: "Immunotherapy-naive metastatic NSCLC, including oligometastatic disease",
    issue: "LONESTAR tested radiation or surgery as local consolidative therapy after 12 weeks of nivolumab plus ipilimumab in patients without progression or dose-limiting toxicity.",
    organization: "MD Anderson Cancer Center and LONESTAR investigators",
    population: "166 patients were randomized after induction; 77 had oligometastatic disease at randomization.",
    comparator: "Continued nivolumab plus ipilimumab alone versus local consolidative radiation or surgery followed by the same dual immunotherapy.",
    endpoint: "Overall survival and progression-free survival in the overall and oligometastatic populations.",
    effect: "Median OS was 52.8 months with immunotherapy alone versus 43.2 months with local consolidation (HR 1.14; 95% CI 0.75-1.74; p=0.54). Median PFS was 24.3 versus 31.3 months (HR 0.79; 95% CI 0.54-1.15; p=0.22); no benefit was reported in the oligometastatic subgroup.",
    whyMatters: "Local consolidation has been attractive for selected oligometastatic NSCLC, but this randomized result argues against routine addition after dual checkpoint blockade in an unselected population.",
    whoAffected: "Patients with metastatic or oligometastatic NSCLC, thoracic oncologists, radiation oncologists, surgeons, multidisciplinary tumor boards, and payers.",
    decisionImpact: "Should temper routine radiation or surgery after nivolumab plus ipilimumab outside individualized indications or trials.",
    evidenceStrength: "Moderate to high for the negative randomized result; generalizability is limited by the single-center design and selected post-induction population.",
    limitations: "Single-center, open-label, 166-patient trial; subgroup power was limited; treatment techniques and selection may differ across centers; conference-only report without full peer-reviewed publication.",
    indiaImpact: "The result is relevant to multidisciplinary care in India, but no India enrollment, guideline response, comparative cost, reimbursement, or local implementation study was verified.",
    cost: "No formal cost-effectiveness analysis was reported; the result questions adding radiation or surgery costs and burden without demonstrated survival benefit.",
    nextMilestone: "Peer-reviewed publication, prespecified subgroup detail, treatment-quality analysis, and guideline responses.",
    verification: "Verified from IASLC's official WCLC release and the registered LONESTAR study NCT03391869. Grade 3 or higher adverse events were not increased overall, but pneumonitis was 9.5% with local consolidation versus 4.9% with immunotherapy alone.",
    source: "https://www.iaslc.org/iaslc-news/press-release/local-consolidative-therapy-does-not-improve-survival-after-dual",
    secondarySource: "https://clinicaltrials.gov/study/NCT03391869"
  },
  {
    id: "wclc2026-impower030-neutral",
    title: "IMpower030 perioperative atezolizumab final analysis",
    short: "IMpower030 neutral",
    category: "Neutral Phase III perioperative evidence",
    status: "neutral",
    statusLabel: "Primary endpoint not statistically significant",
    geography: "Global randomized trial; presented in Seoul, Republic of Korea",
    date: "12 September 2026",
    cancer: "Resectable stage IIB-IIIB non-small-cell lung cancer",
    issue: "Final Phase III IMpower030 results compared perioperative atezolizumab plus platinum-based chemotherapy with chemotherapy alone.",
    organization: "Roche/Genentech and IMpower030 investigators",
    population: "Adults with resectable stage IIB-IIIB NSCLC; full randomized population size was not reported in the captured IASLC release.",
    comparator: "Perioperative atezolizumab plus platinum chemotherapy versus placebo plus chemotherapy.",
    endpoint: "Primary event-free-survival endpoint, with pathologic response, disease-free survival, overall survival, surgical feasibility, and safety also reported.",
    effect: "Median event-free survival was 62.8 versus 34.9 months, but the prespecified statistical threshold was not met. Pathologic complete response was 30.6% versus 8.6%, and major pathologic response was 54.3% versus 24.9%; hazard ratio and confidence interval were not reported in the captured release.",
    whyMatters: "The study shows why favorable medians and pathologic-response rates cannot substitute for a statistically successful primary endpoint when judging a perioperative regimen.",
    whoAffected: "Patients with resectable NSCLC, thoracic surgeons, medical oncologists, pathologists, multidisciplinary teams, regulators, and payers.",
    decisionImpact: "Does not independently establish this perioperative atezolizumab regimen as superior; detailed analysis may still inform trial design and biomarker selection.",
    evidenceStrength: "Moderate: randomized Phase III final results were officially presented, but the primary endpoint was not met and key effect estimates were absent from the public release.",
    limitations: "Conference-only report; sample size, EFS hazard ratio and confidence interval, full OS data, subgroup analyses, complete safety tables, and patient-reported outcomes were not reported in the captured release.",
    indiaImpact: "No India-specific outcome, CDSCO perioperative indication change, official India regimen price, reimbursement, or procurement milestone was verified.",
    cost: "No cost-effectiveness result or official India regimen cost was reported; perioperative immunotherapy adds treatment duration and monitoring without a statistically successful primary endpoint in this trial.",
    nextMilestone: "Full abstract/slides and peer-reviewed publication, complete hazard-ratio and safety reporting, biomarker analyses, and any regulator or guideline response.",
    verification: "Verified from IASLC's official WCLC release and ClinicalTrials.gov NCT03456063. Surgical cancellation rates were reported as low and similar, and no new safety signal was identified.",
    source: "https://www.iaslc.org/iaslc-news/press-release/perioperative-atezolizumab-plus-chemotherapy-more-doubles-event-free",
    secondarySource: "https://clinicaltrials.gov/study/NCT03456063"
  },
  {
    id: "tacti004-efti-manufacturing-followup",
    title: "TACTI-004 efti manufacturing and futility follow-up",
    short: "TACTI-004 manufacturing follow-up",
    category: "Manufacturing / negative trial follow-up",
    status: "negative",
    statusLabel: "Sponsor-reported root-cause signal",
    geography: "Global Phase III trial; India participation authorized",
    date: "11 September 2026",
    cancer: "First-line advanced or metastatic non-small cell lung cancer",
    issue: "Immutep reported that its ongoing root-cause analysis of the discontinued Phase III TACTI-004 trial identified structural differences, including a subtle N-glycan difference, between eftilagimod alfa manufactured at 2,000 L scale for TACTI-004 and material manufactured at 200 L scale for earlier studies.",
    organization: "Immutep Limited; Merck & Co. supplied pembrolizumab; TACTI-004 investigators",
    population: "The July sponsor update reported a 173-patient TACTI-004 futility-analysis population with untreated advanced or metastatic NSCLC without EGFR, ALK, or ROS1 genomic aberrations. CDSCO had authorized up to 58 participants from India under the trial permission.",
    comparator: "Eftilagimod alfa plus pembrolizumab and chemotherapy versus placebo plus pembrolizumab and chemotherapy in a randomized, double-blind Phase III trial.",
    endpoint: "The planned interim analysis assessed futility for the Phase III efficacy program. The ongoing root-cause work is examining clinical, pharmacological, immune-monitoring, and manufacturing factors rather than testing a prespecified clinical endpoint.",
    effect: "The previously reported interim objective response rate was 42.9% with efti versus 55.1% with placebo, and the trial was stopped for futility. On 11 September, Immutep said the 2,000 L product showed structural differences and a markedly different immune-activation profile from earlier 200 L batches; the company called these differences potentially relevant and contracted a new 200 L manufacturing run.",
    whyMatters: "A possible scale-up-related product difference can affect how a failed pivotal immunotherapy trial is interpreted and how future comparability, potency, and manufacturing controls are designed. It does not reverse the negative Phase III result or establish that manufacturing caused the futility outcome.",
    whoAffected: "Participants and investigators in the global TACTI-004 program, including India sites; patients with first-line advanced NSCLC; regulators; trial sponsors; manufacturing and quality teams; and researchers evaluating efti in head and neck cancer or soft tissue sarcoma.",
    decisionImpact: "The update may change manufacturing strategy, comparability testing, regulatory discussions, and whether future efti trials use 200 L material. It should not change routine NSCLC treatment or support clinical use of efti outside trials.",
    evidenceStrength: "High for the trial discontinuation and the sponsor's decision to revert to a 200 L manufacturing run; low to moderate for causality because the root-cause analysis is incomplete, the analytical differences are sponsor-reported, and no independent validation or direct demonstration that the structural difference caused the efficacy failure was available.",
    limitations: "Sponsor-release-only follow-up to a stopped trial; root-cause analysis remains ongoing; no final clinical analysis, complete safety table, validated potency-comparability package, independent laboratory confirmation, regulator conclusion, or peer-reviewed manufacturing analysis was reported. The proposed HNSCC and soft-tissue-sarcoma studies are not final and are targeted no earlier than the second half of 2027, subject to multiple conditions.",
    indiaImpact: "CDSCO authorized up to 58 India participants in TACTI-004 in October 2024, making trial close-out and follow-up directly relevant to India sites and participants. No CDSCO conclusion on the manufacturing finding, India-specific outcome analysis, approval, price, reimbursement, access program, or launch date was reported or verified.",
    cost: "Not applicable to an approved treatment because efti remains investigational. No official treatment price, manufacturing-cost effect, India reimbursement decision, procurement figure, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Completion and public reporting of the root-cause analysis; final TACTI-004 efficacy and safety results; validated analytical and functional comparability data for 200 L versus 2,000 L material; regulator feedback; and final protocols for any HNSCC or neoadjuvant soft-tissue-sarcoma trials.",
    verification: "Verified from Immutep's 11 September 2026 official release, its 13 July clinical update with the 173-patient interim ORR results, ClinicalTrials.gov NCT06726265, and the CDSCO India trial permission. The manufacturing explanation is explicitly labeled as an unresolved sponsor hypothesis, not an established cause of trial failure.",
    source: "https://www.globenewswire.com/news-release/2026/09/11/3360296/0/en/immutep-outlines-focused-development-strategy-for-eftilagimod-alfa-efti.html",
    secondarySource: "https://clinicaltrials.gov/study/NCT06726265"
  },
  {
    id: "who-childhood-cancer-prequalification-eoi",
    title: "WHO childhood-cancer medicine prequalification invitation",
    short: "WHO paediatric oncology EOI",
    category: "Access / manufacturing / procurement",
    status: "systems",
    statusLabel: "WHO market-shaping action",
    geography: "Global, with focus on low- and middle-income countries",
    date: "15 September 2026",
    cancer: "Childhood cancers",
    issue: "WHO highlighted its first invitation for manufacturers of childhood-cancer medicines to submit products for evaluation through the WHO Prequalification Programme, then on 15 September linked that action to a broader 2026-2030 market-shaping strategy.",
    organization: "World Health Organization; Global Platform for Access to Childhood Cancer Medicines; GAP-f; St. Jude Children's Research Hospital; UNICEF; PAHO Strategic Fund",
    population: "Children and adolescents with cancer worldwide, especially the estimated 90% who live in low- and middle-income countries. WHO states that the Global Platform is expected to reach approximately 120,000 children.",
    comparator: "Current fragmented access to products of variable quality, formulations unsuitable for children, and supply interruptions; this is a market-shaping and quality-assurance action, not a comparative clinical trial.",
    endpoint: "Manufacturer submissions, WHO product evaluation and prequalification, development of age-appropriate formulations, and expansion of quality-assured products eligible for international and national procurement.",
    effect: "The invitation covers six medicines needing child-friendly formulations - cyclophosphamide, etoposide, mercaptopurine, methotrexate, procarbazine and temozolomide - plus six medicines with documented access or supply gaps: pegaspargase, asparaginase, preservative-free hydrocortisone, dactinomycin, vincristine and cytarabine. No product prequalification, procurement award, price change, or delivery volume was announced in the update.",
    whyMatters: "Quality-assured supply and age-appropriate formulations are core constraints in childhood cancer care. A WHO prequalification route can lower procurement risk and create clearer development targets for manufacturers, but its impact depends on submissions, successful evaluations, purchasing commitments, and reliable country delivery.",
    whoAffected: "Children with cancer in low- and middle-income countries, caregivers, paediatric oncology programs, medicine manufacturers, national procurement agencies, WHO and partner purchasing platforms, regulators, and supply-chain organizations.",
    decisionImpact: "Manufacturers can decide whether to develop or submit eligible products, while procurement programs and countries can prepare to use future WHO-prequalified products. Current treatment choices should not change solely because the invitation has opened.",
    evidenceStrength: "High for the policy action and named medicine list because both are documented by WHO and its Prequalification Programme. Evidence of downstream access improvement is not yet available because submissions, evaluations, prequalification decisions, contracts, prices, and deliveries remain future milestones.",
    limitations: "The invitation is an enabling regulatory and market-shaping step, not proof of manufacturer participation, product approval, clinical superiority, lower prices, procurement awards, continuous supply, or patient-level outcomes. Country eligibility, timelines, application volume, evaluation outcomes, and financing were not reported in the announcement.",
    indiaImpact: "India is relevant as a major generic-medicine manufacturing and procurement market, but no India manufacturer submission, CDSCO action, India procurement decision, price, program enrollment, delivery commitment, or launch milestone was officially identified in this review.",
    cost: "No product price, tender value, pooled-procurement price, manufacturer subsidy, India reimbursement decision, or cost-effectiveness result was reported or verified.",
    nextMilestone: "Named manufacturer submissions, WHO evaluation and prequalification decisions, published demand forecasts, procurement awards and prices, country delivery and stockout metrics, and any official India manufacturing or access participation.",
    verification: "Verified from WHO's 4 September 2026 departmental update, the WHO Prequalification Programme invitation, and WHO's 15 September 2026 market-shaping strategy launch. This remains an enabling action, not a medicine approval or evidence that any listed product has completed prequalification.",
    source: "https://www.who.int/news/item/04-09-2026-who-advances-access-to-quality-assured--child-friendly-cancer-medicines",
    secondarySource: "https://extranet.who.int/prequal/news/1st-invitation-manufacturers-medicinal-products-treatment-childhood-cancer-submit-expression"
  },
  {
    id: "neoadjuvant-nivolumab-ipilimumab-gbm",
    title: "Neoadjuvant nivolumab plus ipilimumab in recurrent glioblastoma",
    short: "Nivolumab + ipilimumab GBM",
    category: "Early randomized surgical-window evidence",
    status: "conference",
    statusLabel: "Peer-reviewed emerging signal",
    geography: "United States; four-center trial",
    date: "5 September 2026",
    cancer: "Surgically resectable recurrent glioblastoma",
    issue: "A randomized Phase I surgical window-of-opportunity trial evaluated presurgical nivolumab plus ipilimumab, nivolumab alone, or placebo before resection, followed by protocol-defined postoperative checkpoint blockade.",
    organization: "Dana-Farber Cancer Institute-led investigators; UCLA, Stanford, Memorial Sloan Kettering; Bristol Myers Squibb supplied study drugs",
    population: "71 adults were screened, 63 were randomized in the intention-to-treat population, and 58 received study treatment between 2021 and 2024 for surgically resectable recurrent glioblastoma.",
    comparator: "Presurgical nivolumab plus ipilimumab (Arm 1), nivolumab alone (Arm 2), or placebo (Arm 3). After surgery, Arms 1 and 3 received dual checkpoint blockade while Arm 2 continued nivolumab until progression or unacceptable toxicity.",
    endpoint: "Primary endpoint was tumor-infiltrating lymphocyte density. Overall survival and immune-response measures were secondary or exploratory endpoints.",
    effect: "The primary endpoint was met: neoadjuvant dual blockade significantly increased tumor-infiltrating lymphocyte density versus the untreated presurgical control. Median overall survival was 402 days (95% CI 265-571) among patients receiving postoperative dual blockade in Arms 1 and 3 and 273 days (95% CI 166-506) in the nivolumab-alone arm; the study was not designed to establish a definitive survival advantage between these pooled groups.",
    whyMatters: "Glioblastoma has historically shown limited benefit from systemic checkpoint blockade. Demonstrating intratumoral immune activation in a randomized surgical-window study supports further testing of dual PD-1/CTLA-4 blockade and biomarker-directed neoadjuvant strategies, but does not establish a new standard of care.",
    whoAffected: "Adults with surgically resectable recurrent glioblastoma, neuro-oncology and neurosurgical teams, translational investigators, trial sponsors, and regulators evaluating whether pharmacodynamic activity warrants larger efficacy trials.",
    decisionImpact: "The result may change trial-development priorities and biomarker sampling strategies, but should not independently change routine treatment selection because clinical efficacy was not the primary endpoint and the trial was small and Phase I.",
    evidenceStrength: "Moderate as an emerging signal: peer-reviewed, randomized, multicenter evidence met a prespecified tissue pharmacodynamic endpoint and reported confidence intervals for survival. Clinical-efficacy certainty is low because only 63 patients were randomized, postoperative treatment differed by arm, survival was secondary, and the reported comparison pooled two dual-blockade arms.",
    limitations: "Early online peer-reviewed version; Phase I; small sample; primary endpoint was tissue immune activation rather than progression-free or overall survival; no hazard ratio or randomized confirmatory survival test was reported in the abstract; detailed adverse-event rates, quality of life, cost-effectiveness, regulatory filing, approval, and broad generalizability were not established.",
    indiaImpact: "No India trial site, CDSCO authorization, India-specific guideline action, official launch date, combination price, reimbursement decision, procurement pathway, or access program was verified. Both drugs have uses in other cancers, but this glioblastoma regimen is investigational.",
    cost: "Not applicable as an approved glioblastoma regimen. No official regimen price, cost-effectiveness result, India reimbursement decision, or procurement figure was reported or verified.",
    nextMilestone: "A larger prospectively powered efficacy trial with a prespecified survival comparison, complete safety and quality-of-life reporting, biomarker validation, regulatory guidance, and any official India participation or access milestone.",
    verification: "Verified from the 5 September 2026 peer-reviewed Nature Communications article and ClinicalTrials.gov NCT04606316. The article reports no unanticipated toxicities, but detailed grade-specific safety rates were not captured in the abstract. Represented as an emerging signal, not an approval or practice-changing survival claim.",
    source: "https://www.nature.com/articles/s41467-026-77433-z",
    secondarySource: "https://clinicaltrials.gov/study/NCT04606316"
  },
  {
    id: "cervino-etentamig",
    title: "CERVINO etentamig Phase III results",
    short: "Etentamig",
    category: "Randomized Phase III conference results",
    status: "conference",
    statusLabel: "IMS 2026 Phase III presentation",
    geography: "Global trial; presented in Glasgow, United Kingdom",
    date: "25 September 2026",
    cancer: "Relapsed/refractory multiple myeloma",
    issue: "The full IMS 2026 presentation of randomized Phase III CERVINO showed that investigational monthly etentamig, a BCMA x CD3 bispecific T-cell engager, improved response and progression-free survival versus investigator-choice standard available therapies in BCMA-naive, triple-class-exposed relapsed or refractory multiple myeloma.",
    organization: "AbbVie; CERVINO investigators; International Myeloma Society",
    population: "393 randomized, BCMA-naive adults with triple-class-exposed relapsed or refractory multiple myeloma after at least two prior lines; etentamig n=196 and standard available therapy n=197. Median prior lines was three.",
    comparator: "Etentamig 60 mg every four weeks after a single step-up dose versus investigator choice of carfilzomib-dexamethasone, selinexor-bortezomib-dexamethasone, or elotuzumab-pomalidomide-dexamethasone.",
    endpoint: "Dual primary endpoints of objective response rate and progression-free survival; secondary endpoints included overall survival, depth and duration of response, MRD negativity, safety, and patient-reported outcomes.",
    effect: "ORR was 74.0% versus 45.7%, difference 28.3 percentage points (95% CI 18.5-37.5), p<0.0001. Median PFS was not reached versus 6.2 months, HR 0.40 (95% CI 0.29-0.54), p<0.0001; 12-month PFS was 62.1% versus 28.4%. Twelve-month OS was 87.9% versus 72.0%, HR 0.48 (95% CI 0.29-0.77), nominal p=0.0012, but the prespecified OS boundary was not crossed.",
    whyMatters: "Triple-class-exposed myeloma remains a high-need setting, and BCMA-directed therapies are often constrained by cytokine-release, infection, monitoring, and site-of-care burden. The full randomized CERVINO presentation supports a monthly BCMA bispecific strategy that could affect sequencing and outpatient or community delivery if regulatory review confirms a favorable benefit-risk profile.",
    whoAffected: "Patients with triple-class-exposed relapsed or refractory multiple myeloma, myeloma specialists, community oncology programs evaluating bispecific delivery, infusion centers, payers, AbbVie, and regulators assessing the etentamig evidence package.",
    decisionImpact: "The randomized result supports regulatory discussion and planning for a potentially lower-burden monthly BCMA bispecific pathway, including outpatient and non-academic delivery, while treatment use must wait for regulatory review and a complete evidence package.",
    evidenceStrength: "Moderate-to-high as a conference signal: randomized global Phase III evidence met both primary endpoints with numerical confidence intervals and detailed conference reporting. It remains investigational, has not yet been independently peer reviewed in a full manuscript, and overall survival was not formally significant at the interim boundary.",
    limitations: "Conference-presented interim analysis without an independent peer-reviewed full publication; median OS was not reached and the prespecified OS efficacy boundary was not crossed. Standard available therapy was heterogeneous, prior BCMA exposure was excluded, follow-up was 11.4 months, and regulatory filing, approval, quality-of-life detail, price, and broad access are unresolved.",
    indiaImpact: "No CDSCO authorization, India launch date, India price, reimbursement decision, procurement pathway, India trial-site details, or India-specific access program was verified.",
    cost: "No official price, cost-effectiveness result, India reimbursement, or procurement figure was reported or verified.",
    nextMilestone: "Peer-reviewed full publication, regulatory filing and review outcomes, mature overall survival, complete patient-reported outcomes, longer infection follow-up, and any official India trial, authorization, pricing, or access announcement.",
    verification: "Verified from AbbVie's official numerical Phase III release, the IMS 2026 LBA-01 presentation report, and the NCT06158841 registry. Represented as conference Phase III evidence, not an approval or routine-care recommendation. Grade 3/4 infections were 27.7% versus 19.2%; Grade 5 infections were 1.5% versus 3.1%. With the single step-up regimen, CRS occurred in 28.3%, mostly Grade 1, with no Grade 3 or higher CRS and one Grade 1 ICANS event.",
    source: "https://news.abbvie.com/2026-09-03-AbbVie-Announces-Positive-Topline-Results-from-the-Phase-3-CERVINO-Trial-Showing-Etentamig-Significantly-Improved-Response-Rate-and-Progression-Free-Survival-in-Patients-with-Relapsed-Refractory-Multiple-Myeloma",
    secondarySource: "https://clinicaltrials.gov/study/NCT06158841"
  },
  {
    id: "sanovo-savolitinib-osimertinib",
    title: "SANOVO first-line savolitinib plus osimertinib in EGFR/MET lung cancer",
    short: "SANOVO China filing accepted",
    category: "Regulatory review / investigational first-line EGFR and MET therapy",
    status: "regulatory",
    statusLabel: "China NDA accepted for review; no first-line approval; Phase III conference evidence",
    geography: "China regulatory review; prior ESMO data presented in Madrid",
    date: "26 November 2026",
    cancer: "Treatment-naive EGFR-mutated, MET-overexpressing locally advanced or metastatic NSCLC",
    issue: "HUTCHMED announced NMPA acceptance for review of the first-line savolitinib plus osimertinib application for EGFR-mutated, MET-overexpressing advanced NSCLC. The application is supported by the blinded randomized China Phase III SANOVO trial presented at ESMO on 26 October 2026 (LBA69); this is not a first-line approval.",
    organization: "HUTCHMED; AstraZeneca; SANOVO investigators",
    population: "326 treatment-naive patients in China with locally advanced or metastatic nonsquamous NSCLC, EGFR exon 19 deletion or L858R mutation, and MET IHC 2+ or 3+ overexpression; 162 received the combination and 164 received osimertinib plus placebo.",
    comparator: "Savolitinib plus osimertinib versus osimertinib alone.",
    endpoint: "Investigator-assessed progression-free survival was primary; independent-review PFS, overall survival, response, duration, disease control, and safety were secondary endpoints.",
    effect: "In the ITT population, median PFS was 24.9 months (95% CI 22.1-27.6) versus 13.8 months (95% CI 10.9-16.6), HR 0.56 (95% CI 0.43-0.74; p<0.0001). In the IHC 3+ greater-than-90% population, median PFS was 24.8 versus 11.1 months, HR 0.45 (95% CI 0.31-0.66; p<0.0001). Secondary OS was 44.5 versus 34.9 months, HR 0.48 (95% CI 0.33-0.68), with 40.5% maturity reported in secondary coverage and three-year OS 67.4% versus 47.4%.",
    whyMatters: "The randomized result supports testing for de novo MET overexpression at diagnosis and shows that dual EGFR/MET blockade can delay progression in a subgroup with poorer outcomes on EGFR inhibition alone. It may establish an all-oral biomarker-directed first-line option if regulators confirm the benefit-risk profile.",
    whoAffected: "Patients in China with untreated EGFR-mutated, MET-overexpressing advanced NSCLC; thoracic oncologists; pathology laboratories implementing MET IHC; regulators; guideline panels; payers; and health systems.",
    decisionImpact: "Starts public tracking of the China review and possible label and testing criteria. It does not justify unselected use, establish first-line authorization, or compare the combination against regimens not studied in SANOVO.",
    evidenceStrength: "High for PFS within the study population because this was a 326-patient randomized, placebo-controlled Phase III trial with statistically significant results in the ITT and high-MET populations. Certainty is lower for OS because it was secondary and incompletely mature, and for global generalizability because the study was conducted in China.",
    limitations: "China-only population; investigator-assessed primary endpoint; MET IHC threshold and assay implementation may limit reproducibility; the sponsor source did not report an OS p value or multiplicity conclusion; detailed response, quality-of-life, dose-modification, and full grade-specific safety tables remain incomplete in the reviewed public disclosure.",
    indiaImpact: "No CDSCO authorization, India launch date, India price, reimbursement decision, procurement pathway, or India-specific biomarker-testing implementation milestone was verified. India relevance is indirect until a local regulatory or access action is official.",
    cost: "No official price, cost-effectiveness result, India reimbursement, or procurement figure for this first-line combination was reported or verified.",
    nextMilestone: "China regulatory decision and exact label, peer-reviewed publication, mature OS and detailed safety, guideline review and any India access update.",
    safety: "Earlier conference disclosure reported combination discontinuations due to adverse events in 14.8% and fatal adverse events excluding progression in 4.3% versus 4.8%. The filing announcement reported no new safety concerns; this does not establish equal toxicity.",
    verification: "HUTCHMED exchange announcement verifies the reported acceptance; no separate NMPA decision was verified. ClinicalTrials.gov NCT05009836 confirms the design; 326 is the presented analysis population, not the registry's estimated enrollment. Earlier China SACHI approval is post-EGFR-TKI in MET-amplified disease and does not cover this first-line application.",
    source: "https://www.lse.co.uk/rns/HCM/nda-acceptance-in-china-for-orpathys-osimertinib-eyunnne7a20duhs.html",
    secondarySource: "https://clinicaltrials.gov/study/NCT05009836"
  },
  {
    id: "prostate-cardio-referral",
    title: "Routine cardiovascular referral in prostate cancer",
    short: "Prostate cardio-oncology",
    category: "Supportive care / care delivery",
    status: "neutral",
    statusLabel: "Randomized neutral clinical-events result",
    geography: "Eight-country trial across 55 sites",
    date: "30 August 2026",
    cancer: "Prostate cancer",
    issue: "Routine internist or cardiologist referral with protocol-driven statin, blood-pressure, smoking, diet, and exercise management for patients newly diagnosed with prostate cancer or starting androgen-deprivation therapy.",
    organization: "International randomized trial investigators; JAMA Internal Medicine",
    population: "2,487 patients diagnosed with prostate cancer within 12 months or recently starting/planning first androgen-deprivation therapy; patients already taking a statin with systolic blood pressure at or below 130 mm Hg were excluded.",
    comparator: "Usual care plus routine cardiovascular-specialist referral versus usual care alone.",
    endpoint: "Hierarchical composite of cardiovascular death, myocardial infarction, stroke, heart failure, suboptimal cholesterol, and suboptimal systolic blood pressure, analyzed by win ratio.",
    effect: "At median follow-up of 5.8 years, the win ratio favored referral at 1.60 (95% CI 1.42-1.81), driven mainly by 12 mg/dL lower cholesterol (95% CI 9-15) from greater protocol-mandated statin use. Hard cardiovascular events did not differ: subdistribution HR 1.08 (95% CI 0.79-1.49).",
    whyMatters: "Cardiovascular risk is common in prostate cancer and can be amplified by androgen-deprivation therapy. This large randomized study supports more reliable risk-factor control through structured referral, but it also cautions against claiming fewer cardiovascular deaths or events without stronger evidence.",
    whoAffected: "Patients with prostate cancer starting or receiving androgen-deprivation therapy, oncologists, primary-care clinicians, internists, cardiologists, cardio-oncology services, and systems deciding whether specialist referral should be routine.",
    decisionImpact: "Health systems may use structured cardiovascular referral to improve statin uptake and risk-factor control, while deciding locally whether universal specialist referral adds enough value over standardized oncology or primary-care pathways given the neutral hard-event result.",
    evidenceStrength: "High for risk-factor control because this was a randomized trial with 2,487 participants, 55 sites, eight countries, and median 5.8-year follow-up. Clinical-event benefit remains unproven because cardiovascular death, myocardial infarction, stroke, and heart failure did not differ.",
    limitations: "The hierarchical composite was dominated by cholesterol control, protocol-mandated statin use exceeded usual guideline practice, event rates were insufficient to establish fewer hard cardiovascular outcomes, and country-specific generalizability and implementation cost were not reported in the abstract.",
    indiaImpact: "India participation, an India-specific referral pathway, reimbursement, cost-effectiveness, or national guideline adoption was not verified. The care-delivery concept is relevant where cardio-oncology capacity is limited, but a scalable primary-care-led alternative may be more feasible than universal specialist referral.",
    cost: "No official intervention cost, cost-effectiveness result, India reimbursement decision, or procurement figure was reported or verified.",
    nextMilestone: "Full-text review of country participation and subgroup results, clinical-event maturation, cost-effectiveness analysis, and guideline or implementation responses.",
    verification: "Verified from the JAMA Internal Medicine randomized-trial abstract indexed in PubMed on 30 August 2026 and ClinicalTrials.gov NCT03127631. Represented as a neutral care-delivery result, not proof that referral reduces cardiovascular events.",
    source: "https://doi.org/10.1001/jamainternmed.2026.4773",
    secondarySource: "https://clinicaltrials.gov/study/NCT03127631"
  },
  {
    id: "mpower-asia-cancer-model",
    title: "MPOWER tobacco control and preventable cancers in Asia",
    short: "MPOWER cancer prevention",
    category: "Prevention / public health policy",
    status: "systems",
    statusLabel: "Regional modeling study",
    geography: "East and South-East Asia",
    date: "30 August 2026",
    cancer: "Thirteen tobacco-related cancers",
    issue: "Projected cancer burden under continuation of current tobacco-control trends versus full implementation of the WHO MPOWER policy package from 2025 to 2050.",
    organization: "Independent investigators using WHO Global Health Observatory and IARC Global Cancer Observatory data; The Lancet Regional Health - Western Pacific",
    population: "Populations of East and South-East Asian countries through 2050, modeled for 13 tobacco-related cancers.",
    comparator: "Continuation of current MPOWER implementation trends versus full implementation of Monitor, Protect, Offer, Warn, Enforce, and Raise policies.",
    endpoint: "Modeled tobacco-attributable and potentially preventable cancer cases from 2025 to 2050.",
    effect: "The study projected 159 million tobacco-related cancer cases, including 44.2 million attributable to current smoking. Full MPOWER implementation was estimated to prevent 3.5 million cancers (95% CI 2.9-4.0 million); after adjustment for Human Development Index variation, the estimate was 2.2 million.",
    whyMatters: "The analysis translates tobacco-control policy implementation into future cancer burden at regional scale. It highlights that prevention policy can avert millions of cancers, while showing that the projected benefit changes materially after socioeconomic adjustment.",
    whoAffected: "National governments, tobacco-control programs, cancer-control planners, public-health agencies, payers, and populations in East and South-East Asia, especially men because modeled smoking-attributable burden was much higher among men.",
    decisionImpact: "Whether governments intensify MPOWER implementation and incorporate modeled cancer prevention into tobacco taxation, smoke-free laws, cessation support, warning, advertising-control, and surveillance decisions.",
    evidenceStrength: "Moderate for policy planning: the study uses authoritative WHO and IARC inputs and reports uncertainty intervals, but outcomes are modeled projections rather than observed reductions in cancer incidence.",
    limitations: "Fixed-effects ecological modeling cannot prove causal patient-level effects, future smoking prevalence and policy enforcement may differ from assumptions, the estimate fell from 3.5 million to 2.2 million after HDI adjustment, and country-level implementation effects may vary substantially.",
    indiaImpact: "The abstract describes East and South-East Asia rather than South Asia, so India should not be assumed to be included. The policy lesson is relevant to Indian tobacco and cancer-control planning, but no India-specific burden, intervention effect, funding, or procurement result was verified from this study.",
    cost: "No intervention budget, cost-effectiveness estimate, India program cost, or procurement figure was reported in the abstract.",
    nextMilestone: "Country-level estimates, full methods review, observed policy uptake, smoking-prevalence changes, cancer-incidence validation, and India-specific modeling from authoritative sources.",
    verification: "Verified from the peer-reviewed abstract indexed in PubMed on 30 August 2026 and the DOI record. Kept as a modeled prevention-policy signal rather than an observed clinical-effect claim.",
    source: "https://doi.org/10.1016/j.lanwpc.2026.101962",
    secondarySource: "https://pubmed.ncbi.nlm.nih.gov/42668493/"
  },
  {
    id: "bemotrizinol-sunscreen",
    title: "Bemotrizinol sunscreen order takes effect",
    short: "Bemotrizinol",
    category: "Prevention / regulatory policy",
    status: "regulatory",
    statusLabel: "FDA order effective",
    geography: "United States; ingredient already used in multiple other markets",
    date: "9 August 2026",
    cancer: "Skin cancer prevention",
    issue: "FDA's final administrative order permitting bemotrizinol as an active ingredient in nonprescription sunscreen products took effect under OTC Monograph M020.",
    organization: "U.S. Food and Drug Administration; DSM Nutritional Products LLC",
    population: "Adults and children 6 months and older using sunscreen in the United States; manufacturers formulating compliant OTC sunscreen products.",
    comparator: "Existing permitted US sunscreen active ingredients and formulations; this is a monograph authorization, not a comparative cancer-prevention trial.",
    endpoint: "Regulatory effective date and expansion of permitted broad-spectrum sunscreen ingredients; not a patient-level oncology endpoint.",
    effect: "FDA concluded bemotrizinol is generally recognized as safe and effective at concentrations up to 6% under the order's conditions. It provides UVA and UVB protection and is the first new active ingredient added to the US OTC sunscreen monograph since the late 1990s.",
    whyMatters: "Sunscreen is a cancer-prevention intervention. The effective order expands the ingredients manufacturers may use in US products and may improve formulation choice, but it does not by itself prove superior skin-cancer prevention or mean products are immediately available on shelves.",
    whoAffected: "US consumers, dermatology and prevention clinicians, sunscreen manufacturers, retailers, and public-health programs promoting sun protection are directly affected. Other countries are not covered by this FDA order.",
    decisionImpact: "Manufacturers may now formulate compliant US OTC sunscreens with bemotrizinol, while clinicians and consumers should continue to judge products by broad-spectrum protection, SPF, correct use, and combined sun-protection measures rather than assuming ingredient-level superiority.",
    evidenceStrength: "High for the regulatory status and permitted conditions because the source is FDA's final administrative order and supporting scientific review. Evidence here is regulatory and prevention-policy evidence, not randomized evidence comparing skin-cancer incidence between sunscreen ingredients.",
    limitations: "The final order was posted in June 2026 and became effective on 9 August 2026. FDA states that manufacturers determine retail timing. No product-specific launch, price, comparative efficacy advantage, adherence gain, or reduction in melanoma or keratinocyte-cancer incidence was established by this action.",
    indiaImpact: "No CDSCO rule change, India launch, product price, procurement decision, or new Indian sunscreen standard was verified. Bemotrizinol-containing products may already exist under other jurisdictions, but this FDA action applies only to the United States.",
    cost: "No official product price was announced. The order grants DSM or its licensees, assignees, or successors 18 months of statutory exclusivity for drugs incorporating the described change, beginning when lawful marketing under the order is possible.",
    nextMilestone: "First compliant US product launches, labeling and formulation details, real-world availability and price, and any later evidence on adherence, tolerability, or population-level prevention outcomes.",
    verification: "Verified against FDA Final Administrative Order OTC000039, the supporting FDA scientific review, FDA's June 2026 announcement, and FDA's sunscreen consumer guidance. Promoted on the 9 August 2026 effective date as a prevention and regulatory milestone, not as a cancer treatment or comparative efficacy claim.",
    source: "https://www.accessdata.fda.gov/drugsatfda_docs/omuf/order/supportDoc/OTC000039/Final_Administrative_Order.pdf",
    secondarySource: "https://www.fda.gov/news-events/press-announcements/fda-expands-sunscreen-options-first-time-20-years"
  },
  {
    id: "fda-cgt-potency-assurance-2026",
    title: "FDA final cell and gene therapy potency-assurance guidance",
    short: "FDA CGT potency guidance",
    category: "Manufacturing quality / regulatory policy",
    status: "regulatory",
    statusLabel: "Final FDA guidance; nonbinding recommendations",
    geography: "United States; global developer and manufacturing relevance",
    date: "2 November 2026",
    cancer: "Cellular and gene therapies across cancers and other serious diseases",
    issue: "FDA finalized a lifecycle Potency Assurance Strategy for human cellular and gene therapy products, replacing its 2011 potency-testing guidance and integrating manufacturing-process design, material and process controls, in-process testing, and lot-release potency assays.",
    organization: "U.S. Food and Drug Administration Center for Biologics Evaluation and Research, Office of Therapeutic Products",
    population: "Manufacturers, applicants, quality laboratories, treatment centers, regulators, and patients affected by autologous, allogeneic, viral-vector, genome-editing, and other cellular or gene therapy products, including oncology products.",
    comparator: "The 2026 lifecycle, risk-based potency-assurance framework versus FDA's superseded January 2011 guidance focused on potency tests for cellular and gene therapy products.",
    endpoint: "Regulatory manufacturing-quality policy; not a patient-level clinical endpoint.",
    effect: "FDA recommends that potency risk be managed across development and commercialization through process and material controls, in-process tests, and potency lot-release assays. The guidance addresses short shelf-life, viral-vector, and patient-specific products and applies from early IND development through BLA review and postmarket verification.",
    whyMatters: "Cancer cell and gene therapies can be sensitive to starting material, manufacturing variability, transport, short shelf life, and assay limitations. A final regulator framework can change CMC strategy, comparability packages, release testing, manufacturing investment, and how product consistency is demonstrated before patient administration.",
    whoAffected: "Oncology cell-therapy and gene-therapy developers, contract manufacturers, analytical laboratories, regulators, transplant and cellular-therapy centers, trial networks, and patients receiving complex individualized or batch-manufactured products.",
    decisionImpact: "Sponsors may need to redesign potency strategies, link assays more explicitly to mechanism and intended biological activity, and build controls across the product lifecycle. The guidance does not approve any therapy, mandate a single assay, or establish that a product is clinically effective.",
    evidenceStrength: "High for FDA's final policy position because the final guidance, docket, and regulator announcement are public. Evidence is regulatory and manufacturing guidance, not comparative clinical-outcome evidence, and the recommendations are nonbinding.",
    limitations: "No implementation outcomes, enforcement case, product-specific remediation, approval acceleration, batch-failure reduction, access improvement, or patient-outcome effect has been measured. Alternative approaches may be used when they satisfy applicable requirements, and product-specific expectations still require regulator interaction.",
    indiaImpact: "No CDSCO guidance change, India manufacturing rule, inspection action, product-specific filing, procurement decision, price effect, or local capacity program was verified. Indirect relevance is substantial for Indian manufacturers and sites participating in global CGT programs designed around FDA CMC expectations.",
    cost: "Not applicable to therapy pricing. FDA did not report implementation cost, development savings, product price, reimbursement effect, India price, or procurement impact.",
    nextMilestone: "FDA's 10 December 2026 implementation webinar, product-specific application in IND and BLA reviews, inspection or compliance examples, measured manufacturing outcomes, and any related CDSCO or other regulator guidance.",
    verification: "Verified from FDA's final guidance page, the final guidance document under docket FDA-2023-D-4299, and FDA's 2 November 2026 announcement. The record is represented as a manufacturing and regulatory-policy change, not a treatment approval or demonstrated access gain.",
    source: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-potency-assurance-cellular-and-gene-therapy-products",
    secondarySource: "https://www.fda.gov/news-events/press-announcements/fda-provides-clarity-support-cell-and-gene-therapy-development-and-quality"
  },
  {
    id: "fda-trialblazer",
    title: "FDA Operation TrialBlazer trial-policy package",
    short: "TrialBlazer",
    category: "Trial methodology / regulatory policy",
    status: "regulatory",
    statusLabel: "FDA policy package",
    geography: "United States; global sponsor relevance",
    date: "15 September 2026",
    cancer: "All cancers",
    issue: "FDA announced a clinical-development modernization package spanning expedited first-in-human IND preparation, phase-specific CMC expectations, dose-selection guidance, one-trial-plus-confirmatory-evidence approaches, and master protocol guidance.",
    organization: "U.S. Food and Drug Administration; U.S. Department of Health and Human Services Operation TrialBlazer",
    population: "Drug and biologic sponsors, academic medical centers, contract research organizations, oncology trial networks, regulators, and patients affected by trial-startup and pivotal-evidence timelines.",
    comparator: "Current sequential IND and pivotal-trial development practices versus proposed or updated FDA processes intended to reduce avoidable delay while retaining safety and effectiveness standards.",
    endpoint: "Regulatory policy and trial-methodology change; not a patient-level clinical endpoint.",
    effect: "FDA stated that phase-appropriate early-development expectations could save 6 to 12 months. On 15 September, FDA finalized the Expedited IND Pilot design, opened applications through 30 October 2026, and said it expects to select 8-10 sponsor-qualified-research-institution pairs for rolling pre-IND review and coordinated startup.",
    whyMatters: "Oncology development relies heavily on first-in-human dose selection, complex biologics, targeted therapies, rare molecular subsets, basket/platform trials, and single pivotal datasets with confirmatory evidence. A regulator-level change to these evidence pathways can alter trial startup, study design, investment decisions, and how quickly investigational cancer therapies reach patients.",
    whoAffected: "US oncology sponsors and trial sites are most directly affected; global oncology developers, academic cancer centers, patients seeking early-phase trials, and regulators or payers interpreting FDA precedent may also be affected.",
    decisionImpact: "Whether oncology sponsors redesign early IND packages, use quantitative systems pharmacology or other model-informed starting-dose methods, pursue master-protocol structures, or plan evidence packages around one rigorous trial plus confirmatory evidence rather than defaulting to duplicate pivotal trials.",
    evidenceStrength: "High for the existence, final pilot design, application window, and planned cohort size because these are documented by FDA. Evidence is policy-level, not clinical-outcome evidence, and several broader TrialBlazer components remain guidance or implementation proposals.",
    limitations: "This is not an oncology approval, guideline, reimbursement decision, or completed trial. The initial pilot is limited to 8-10 sponsor-institution pairs, selection has not occurred, and no evidence yet shows shorter trial startup, fewer clinical holds, faster approvals, or maintained outcome quality.",
    indiaImpact: "No direct CDSCO policy change was verified. India relevance is indirect: global oncology programs may adapt study design or evidence generation around FDA expectations, while Indian trial sites and regulators may later face protocol designs influenced by these US policy shifts.",
    cost: "Not applicable for therapy pricing. Potential development-cost and time savings are policy claims; no official product price, procurement figure, or India reimbursement effect applies.",
    nextMilestone: "Application close on 30 October 2026, selection of the 8-10 initial pairs, first accepted rolling pre-IND components, measured effects on clinical holds and startup time, and oncology-specific examples.",
    verification: "Captured from FDA's 6 August 2026 modernization package and updated from FDA's 15 September final Expedited IND Pilot announcement. Treated as a watchlist signal because participant selection and measured implementation effects remain pending.",
    source: "https://www.fda.gov/industry/fda-actions-accelerate-and-modernize-early-and-late-stage-clinical-development",
    secondarySource: "https://www.fda.gov/news-events/press-announcements/fda-launches-expedited-ind-pilot-begins-accepting-applications"
  },
  {
    id: "rp1-adcom",
    title: "RP1 + nivolumab accelerated approval after advisory split",
    short: "RP1 / Tudriqev",
    category: "Regulatory evidence",
    status: "regulatory",
    statusLabel: "FDA accelerated approval",
    geography: "United States",
    date: "6 August 2026",
    cancer: "Advanced cutaneous melanoma",
    issue: "Vusolimogene oderparepvec-wtpg (Tudriqev/RP1) plus nivolumab after progression on anti-PD-1 therapy",
    organization: "Replimune + Bristol Myers Squibb; FDA Cellular, Tissue, and Gene Therapies Advisory Committee",
    population: "140 adults in the open-label, multiregional, single-arm IGNYTE study after anti-PD-1 progression; FDA's efficacy-evaluable population included 91 patients with at least one noninjected lesion.",
    comparator: "No concurrent randomized control. The approval relies on single-arm response and durability evidence, with post-approval trial requirements to verify clinical benefit.",
    endpoint: "Accelerated approval based on objective response rate and duration of response",
    effect: "FDA reported ORR 24.2% (95% CI 15.8%-34.3%) and median DoR 14.1 months (95% CI 10.7-not reached). The July advisory review remains important context because FDA and external reviewers had previously debated how to interpret the single-arm evidence package.",
    whyMatters: "A previously pending and contested oncolytic-immunotherapy application is now an FDA accelerated approval in a difficult post-PD-1 melanoma setting. The update changes the dashboard decision state from watchful regulatory uncertainty to approved-but-conditional use with confirmatory-trial obligations.",
    whoAffected: "Adults with unresectable advanced cutaneous melanoma after anti-PD-1 therapy, melanoma specialists, trial investigators, regulators, and payers evaluating accelerated-approval evidence.",
    decisionImpact: "Whether clinicians and payers adopt Tudriqev plus nivolumab now that it is available under accelerated approval, while tracking confirmatory-trial requirements and the unresolved clinical-benefit verification question.",
    evidenceStrength: "High for the regulatory outcome, indication, efficacy population, ORR, DOR, safety warnings, and confirmatory-trial condition because these are documented in FDA's approval notice and oncology approval index.",
    limitations: "The evidence remains single-arm and accelerated-approval based. Continued approval may be contingent on confirmatory trial verification of clinical benefit, and prior FDA advisory materials raised interpretability concerns around injected-lesion assessment and isolating RP1's contribution from nivolumab.",
    indiaImpact: "No CDSCO authorization, India launch date, price, reimbursement decision, or procurement pathway for Tudriqev/RP1 was verified. Any relevance to Indian practice remains dependent on later local filing or access mechanisms.",
    cost: "No official US commercial price or India price was verified in this pass.",
    nextMilestone: "Full prescribing information posting on Drugs@FDA, confirmatory-trial details and progress, committee minutes/transcript, launch/pricing disclosures, and any India filing or access announcement.",
    verification: "Updated from FDA's accelerated approval notice and FDA oncology approval notifications index, with the earlier FDA advisory committee page retained as regulatory-history context. The treatment dossier now carries the approved-use fields; this watchlist record preserves the evidence controversy and conditional-approval follow-up needs.",
    source: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-grants-accelerated-approval-vusolimogene-oderparepvec-wtpg-combination-nivolumab-melanoma",
    secondarySource: "https://www.fda.gov/drugs/resources-information-approved-drugs/oncology-cancerhematologic-malignancies-approval-notifications"
  },
  {
    id: "optima",
    title: "OPTIMA genomic de-escalation",
    short: "OPTIMA",
    category: "De-escalation",
    status: "conference",
    statusLabel: "Conference-only",
    geography: "UK-led international",
    date: "29 May 2026",
    cancer: "Breast cancer",
    issue: "Prosigna 50-gene assay to omit adjuvant chemotherapy",
    organization: "UCL + University of Glasgow + Veracyte",
    population: "4,429 adults aged 40+ with hormone-sensitive early breast cancer after surgery",
    comparator: "Usual chemotherapy plus endocrine therapy vs assay-guided chemotherapy omission in low-score patients",
    endpoint: "Five-year cancer-free survival / noninferiority",
    effect: "Conference coverage reported 94.9% vs 93.7% five-year cancer-free survival in the low-score comparison, supporting noninferiority of omitting chemotherapy.",
    whyMatters: "This is a high-volume overtreatment question. If the signal holds in the abstract and later publication, many patients could avoid chemotherapy toxicity without materially worsening recurrence outcomes.",
    whoAffected: "Patients with hormone-positive early breast cancer, clinicians deciding adjuvant therapy intensity, and payers deciding genomic-test coverage.",
    decisionImpact: "Whether multigene testing should be used more broadly to justify skipping chemotherapy in lower-risk disease.",
    evidenceStrength: "Randomized international study with thousands of participants and direct patient-level treatment de-escalation relevance.",
    limitations: "The direct ASCO abstract or peer-reviewed paper was not retrieved in this pass. Current representation relies on conference coverage and investigator statements, so exact subgroup definitions and statistical reporting still need primary-source capture.",
    indiaImpact: "Potentially important where chemotherapy burden, fertility concerns and capacity constraints are high, but assay access and reimbursement in India were not verified.",
    cost: "No official India reimbursement or pricing was verified.",
    nextMilestone: "Capture the ASCO/JCO abstract or publication and watch for guideline uptake.",
    verification: "Cross-checked across multiple conference-coverage reports. Primary abstract capture remains pending.",
    source: "https://www.theguardian.com/society/2026/may/29/groundbreaking-genomic-test-spare-breast-cancer-patients-chemotherapy-hormone-therapy",
    secondarySource: "https://www.theguardian.com/society/2026/may/29/breast-cancer-chemotherapy-genomic-test-case-study"
  },
  {
    id: "eagle-ai-esophageal-ct-screening",
    title: "EAGLE AI esophageal-cancer detection on noncontrast CT",
    short: "EAGLE CT screening",
    category: "Diagnostics / AI screening",
    status: "conference",
    statusLabel: "Peer-reviewed multicohort validation",
    geography: "China-led validation across China, the Czech Republic, and Australia",
    date: "22 September 2026",
    cancer: "Esophageal cancer and high-grade intraepithelial neoplasia",
    issue: "AI analysis of existing noncontrast chest CT and low-dose CT to identify people who may need diagnostic endoscopy",
    organization: "Sun Yat-sen University Cancer Center-led EAGLE investigators",
    population: "80,612 participants across development, external test, real-world, prospective hospital, low-dose CT, and paired CT-endoscopy cohorts",
    comparator: "EAGLE predictions compared with endoscopy and histopathology, clinical follow-up, and radiologist interpretation across cohort types; no randomized patient-outcome comparator",
    endpoint: "Cancer and precancer sensitivity, specificity, positive predictive value, false-positive reduction, reader performance, and endoscopy risk stratification",
    effect: "Across eight external test cohorts (n=11,466), cancer sensitivity was 90.0% and specificity 98.5%; precancer sensitivity was 52.5%. Calibration reduced false positives by 72.7% in a 35,402-person real-world cohort while preserving sensitivity. Prospective hospital validation (n=17,446) yielded 42.2% PPV, and a 10,959-person real-world low-dose CT cohort yielded 99.94% specificity. In paired CT-endoscopy cohorts, a higher-sensitivity operating point detected 65.0% of precancers and 78.4% of stage I cancers.",
    whyMatters: "The approach could use chest CT already obtained for other reasons to identify an otherwise difficult-to-screen cancer and triage scarce endoscopy capacity, but diagnostic accuracy alone does not prove fewer late diagnoses or deaths.",
    whoAffected: "Adults receiving chest CT or low-dose lung screening, radiology services, gastroenterology and endoscopy programs, and health systems in high-incidence regions.",
    decisionImpact: "Whether the model should move into prospective workflow trials and targeted endoscopy pathways rather than routine clinical deployment.",
    evidenceStrength: "Moderate diagnostic-validation signal from a large peer-reviewed multicenter and multicountry dataset with prospective hospital validation, but much of the evidence is retrospective and no randomized patient-outcome trial was reported.",
    limitations: "Paired CT-endoscopy analyses were retrospective and the screening simulation came from one prospective site with few positives. Follow-up was under two years in prospective and real-world low-dose CT validation, recommended endoscopy adherence was suboptimal, and the reader study lacked full crossover. Mortality, interval cancers, overdiagnosis, downstream harms, cost-effectiveness, and implementation outcomes were not established.",
    indiaImpact: "Potentially relevant where chest CT is available and endoscopy capacity is constrained, but no India cohort, local workflow validation, CDSCO or ICMR adoption, official price, reimbursement, procurement, or announced launch was verified.",
    cost: "No official software price, integration cost, India reimbursement, procurement price, or cost-effectiveness estimate was reported or verified.",
    nextMilestone: "Prospective diverse-population workflow trials with complete endoscopy follow-up, interval-cancer and harm reporting, patient-outcome and cost-effectiveness analyses, regulatory review, and India validation.",
    verification: "Peer-reviewed Nature Medicine multicohort study registered as ChiCTR2300074806. Findings are represented as diagnostic validation, not proof of screening benefit or an authorization.",
    source: "https://www.nature.com/articles/s41591-026-04656-4"
  },
  {
    id: "bladder-preservation",
    title: "Durvalumab bladder-preservation signal",
    short: "Durvalumab CRT",
    category: "Surgery / RT",
    status: "conference",
    statusLabel: "Conference-only",
    geography: "United Kingdom",
    date: "2 June 2026",
    cancer: "Bladder cancer",
    issue: "Durvalumab added to chemoradiotherapy to avoid cystectomy",
    organization: "Institute of Cancer Research + Royal Marsden + University of Birmingham + AstraZeneca",
    population: "54 patients with aggressive or muscle-invasive bladder cancer in a phase II study",
    comparator: "Single-arm study against historical chemoradiotherapy experience",
    endpoint: "One-year recurrence-free outcome with bladder preservation",
    effect: "Conference coverage reported 46 of 54 patients (85%) without recurrence at one year, versus about 60% in prior chemoradiotherapy studies without immunotherapy.",
    whyMatters: "For some patients, avoiding radical cystectomy changes daily function and quality of life as much as it changes tumor control. This is a distinctly patient-centered oncology development, not just another drug signal.",
    whoAffected: "Patients eligible for bladder-preserving treatment, multidisciplinary uro-oncology teams, and radiotherapy programs.",
    decisionImpact: "Whether this approach should stay investigational, expand in trial networks, or influence future bladder-preservation standards.",
    evidenceStrength: "Meaningful early efficacy in a high-burden setting with direct quality-of-life implications.",
    limitations: "Conference-only phase II data with no randomized control captured in this pass. The result is hypothesis-strengthening, not yet label- or guideline-defining.",
    indiaImpact: "Conceptually important where radical surgery has major quality-of-life consequences, but durvalumab cost and exact study-use access remain major barriers.",
    cost: "Durvalumab is marketed in India, but no official price update or bladder-preservation indication was verified in this pass.",
    nextMilestone: "Retrieve the direct abstract and monitor for comparative confirmation or guideline discussion.",
    verification: "Cross-checked across conference coverage and investigator statements. Direct abstract capture remains pending.",
    source: "https://www.theguardian.com/science/2026/jun/02/drug-bladder-cancer-life-changing-surgery-durvalumab",
    secondarySource: "https://www.thetimes.com/uk/healthcare/article/treatment-bladder-cancer-tracey-emin-52ttgmzr5"
  },
  {
    id: "who-cancer-report",
    title: "WHO/IARC cancer inequity report",
    short: "WHO 2026 report",
    category: "Public health / equity",
    status: "systems",
    statusLabel: "Systems report",
    geography: "Global",
    date: "8 July 2026",
    cancer: "All cancers",
    issue: "WHO and IARC quantify widening cancer-control, survival and access gaps",
    organization: "World Health Organization + International Agency for Research on Cancer",
    population: "People affected by cancer, caregivers, and national cancer systems across 194 WHO Member States",
    comparator: "Current 2024-2026 global burden and access baseline vs 2050 projections; low-income vs high-income survival and medicine-access gaps",
    endpoint: "Projected incidence, mortality, access, survival and lived-experience burden",
    effect: "WHO reported 20.6 million new cases and close to 10 million deaths annually, with annual cases projected to rise to nearly 35 million by 2050. Fewer than one in three countries currently include cancer care in universal health coverage packages, availability of the top 20 priority cancer medicines ranges from 9%-54% in low- and lower-middle-income countries versus 68%-94% in high-income countries, and at least 45% of affected people report financial hardship. WHO's linked breast-cancer survival study estimated median 5-year survival at 41.9% in low-income countries versus 87.3% in high-income countries.",
    whyMatters: "This is a direct cancer-care delivery and equity signal rather than a drug-development headline. It quantifies how much avoidable cancer harm now depends on diagnosis pathways, UHC design, workforce, medicine access and social protection rather than on scientific novelty alone.",
    whoAffected: "Health ministries, UHC planners, hospital networks, prevention programs, civil-society advocates, and patients and families facing access or affordability barriers.",
    decisionImpact: "Whether countries accelerate cancer inclusion in UHC packages, strengthen prevention and early diagnosis, expand essential-medicine access, and incorporate patient and caregiver burden into cancer policy.",
    evidenceStrength: "High for a systems signal: the trigger is an official WHO/IARC global report, supported by a same-day peer-reviewed Nature Medicine analysis of breast-cancer survival estimates.",
    limitations: "This is a systems report built from modeled global estimates and uneven underlying data, not an intervention trial. The linked breast-cancer survival paper had observed registry survival data for 67 of 194 WHO Member States, with especially sparse coverage in low-income and fragile settings.",
    indiaImpact: "Highly relevant for India because the report centers UHC inclusion, prevention, diagnostics, medicine availability and patient financial strain, but this pass did not verify a new India-specific national survival estimate, reimbursement action, or procurement announcement.",
    cost: "Not applicable. The signal is about affordability and system access rather than a single therapy price.",
    nextMilestone: "Track country-level policy responses, any WHO implementation follow-up, and newly released country-specific survival or access updates that can sharpen India-relevant comparisons.",
    verification: "Cross-checked across the 8 July 2026 WHO news release, the WHO Global Status Report on Cancer 2026, and the same-day Nature Medicine paper on global breast-cancer survival.",
    source: "https://www.who.int/news/item/08-07-2026-who-calls-for-urgent-action-as-new-cancer-cases-are-projected-to-nearly-double-by-2050",
    secondarySource: "https://www.nature.com/articles/s41591-026-04531-2"
  },
  {
    id: "workforce",
    title: "Global oncology workforce warning",
    short: "Workforce 2050",
    category: "Workforce",
    status: "systems",
    statusLabel: "Systems report",
    geography: "Global",
    date: "31 May 2026",
    cancer: "All cancers",
    issue: "Projected cancer-care workforce shortfall",
    organization: "Global oncology authorship led from MSK and Queen's University Belfast; Lancet-linked report",
    population: "Global oncology systems, especially countries with diagnostic and nursing shortages",
    comparator: "2025 baseline capacity vs 2050 projected incidence and staffing needs",
    endpoint: "Projected staffing gap, incidence and avoidable-death scenarios",
    effect: "Conference coverage reported a 21% rise in cancer incidence by 2050, more than 35 million annual cases, and a projected 100 million cancer-care worker shortfall, including about 65 million nurses and 16 million diagnostic staff.",
    whyMatters: "Therapeutic progress is not enough if systems cannot diagnose, staff infusion units, read scans, deliver radiotherapy or provide palliative care. This directly affects real-world access and survival.",
    whoAffected: "Health ministries, hospital networks, pathology/radiology training pipelines, and patients in both LMIC and high-income settings.",
    decisionImpact: "Whether countries invest earlier in workforce planning, task-shifting, digital tools and diagnostic capacity instead of treating access failures as downstream surprises.",
    evidenceStrength: "Large-scale system modeling and commission-style analysis with direct care-delivery relevance.",
    limitations: "This is a projection, not an intervention trial. The full Lancet text was not retrieved in this pass, so country-level assumptions and model sensitivity need direct review before more granular claims are made.",
    indiaImpact: "Highly relevant for oncology manpower, pathology, radiology and geographic access planning.",
    cost: "Not applicable.",
    nextMilestone: "Retrieve the full report and map implications to India-specific workforce and infrastructure gaps.",
    verification: "Conference coverage linked the finding to a Lancet report, but full primary-text capture remains pending.",
    source: "https://www.theguardian.com/society/2026/may/31/world-cancer-workforce-crisis-100m-staff-shortfall-report",
    secondarySource: "https://www.theguardian.com/science/2026/jun/06/new-weapons-war-on-cancer-asco-conference-takeaways"
  }
];

const viewTitles = {
  insights: "Morning briefing insights",
  overview: "Global oncology portfolio",
  treatments: "Treatment explorer",
  india: "India access & cost",
  systems: "Technology & equity",
  followup: "ASCO 2025 follow-up",
  watchlist: "Watchlist & systems",
  archive: "Newsletters & headlines"
};

function readEmbeddedJson(id, fallback = null) {
  const element = document.getElementById(id);
  if (!element) return fallback;
  const source = element.textContent?.trim();
  if (!source) return fallback;
  try {
    return JSON.parse(source);
  } catch (error) {
    console.warn(`Embedded JSON parse failed for ${id}`, error);
    return fallback;
  }
}

const initialEditionArchive = readEmbeddedJson("initial-edition-archive");
const initialCurrentEdition = readEmbeddedJson("initial-current-edition");
const embeddedReleaseFingerprint = [
  initialEditionArchive?.currentEditionId || initialCurrentEdition?.id || "",
  initialEditionArchive?.generatedAt || ""
].join("|");
const RELEASE_CHECK_INTERVAL_MS = 60_000;

const state = {
  view: "insights",
  selected: [],
  portfolioSearch: "",
  portfolioFilter: "all",
  watchlistPendingOnly: false,
  portfolioActiveId: "",
  backendPortfolioEntries: null,
  backendStatus: "loading",
  backendSourceSummary: null,
  editionArchive: initialEditionArchive,
  editionDetails: initialCurrentEdition?.id ? { [initialCurrentEdition.id]: initialCurrentEdition } : {},
  activeEditionId: initialEditionArchive?.currentEditionId || initialCurrentEdition?.id || ""
};

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function formatImpactClass(group) {
  return group === "high" ? "high" : group === "moderate" ? "moderate" : "early";
}

const portfolioAliasRules = [
  { match: /pimicotinib|pimjetmi|maneuver|nct05804045/i, aliases: ["Pimjetmi", "Pimicotinib", "ABSK021", "MANEUVER", "NCT05804045", "TGCT", "tenosynovial giant cell tumor"] },
  { match: /portec-?4a|molecular-guided adjuvant|nct03469674/i, aliases: ["PORTEC-4a", "NCT03469674", "Endometrial cancer", "Molecular-integrated risk", "Vaginal brachytherapy", "VBT", "External-beam radiotherapy", "EBRT", "Quality of life", "HRQoL", "De-escalation"] },
  { match: /trop2-nmr|normalized membrane ratio|tropion-lung01|nct04656652|dato-dxd/i, aliases: ["TROP2 NMR", "Normalized membrane ratio", "Quantitative continuous scoring", "QCS", "Datopotamab deruxtecan", "Dato-DXd", "TROPION-Lung01", "NCT04656652", "computational pathology", "NSCLC"] },
  { match: /panku-esophagus01|izalontamab brengitecan|nct06304974/i, aliases: ["PANKU-Esophagus01", "NCT06304974", "Izalontamab brengitecan", "iza-bren", "EGFR-HER3", "bispecific ADC", "esophageal squamous cell carcinoma", "ESCC"] },
  { match: /camoral|perioperative camrelizumab.*hnscc|chictr2000037980/i, aliases: ["CAMORAL", "ChiCTR2000037980", "Camrelizumab", "perioperative chemoimmunotherapy", "HNSCC", "head and neck cancer", "oral cavity cancer", "pathologic complete response"] },
  { match: /early oral nutritional supplementation|early ons|nct04823468/i, aliases: ["NCT04823468", "ONS", "oral nutritional supplementation", "nasopharyngeal carcinoma", "NPC", "chemoradiotherapy", "nutrition", "mucositis", "supportive care"] },
  { match: /dynasty-breast02|trastuzumab pamirtecan|nct06018337/i, aliases: ["DYNASTY-Breast02", "NCT06018337", "Trastuzumab pamirtecan", "DB-1303", "HER2-low", "breast cancer", "interstitial lung disease", "ILD"] },
  { match: /darovasertib-crizotinib-mum|darovasertib.*nda|optimum-0[12]|nct05987332/i, aliases: ["Darovasertib", "IDE196", "Crizotinib", "Xalkori", "OptimUM-01", "OptimUM-02", "NCT05987332", "uveal melanoma", "RTOR", "NDA"] },
  { match: /optimum-010|neoadjuvant darovasertib.*closure/i, aliases: ["OptimUM-010", "Darovasertib", "IDE196", "uveal melanoma", "eye preservation", "trial closure", "enrollment"] },
  { match: /neolipa|ruxotemitide|ltx-315|nct06651151/i, aliases: ["NeoLIPA", "NCT06651151", "Ruxotemitide", "LTX-315", "Pembrolizumab", "Keytruda", "melanoma", "pathological complete response", "pCR"] },
  { match: /iov-lun-202|lifileucel.*nsclc|nct04614103|positility/i, aliases: ["IOV-LUN-202", "NCT04614103", "Lifileucel", "LN-145", "Amtagvi", "POSITILITY", "TIL", "tumor infiltrating lymphocytes", "KRAS", "HER2", "NSCLC"] },
  { match: /liger-hn1|petosemtamab.*pembrolizumab|nct06525220/i, aliases: ["LiGeR-HN1", "NCT06525220", "Petosemtamab", "Pembrolizumab", "Keytruda", "EGFR", "LGR5", "HNSCC", "head and neck cancer"] },
  { match: /impactmf|imetelstat.*myelofibrosis|nct04576156/i, aliases: ["IMpactMF", "NCT04576156", "Imetelstat", "Rytelo", "myelofibrosis", "JAK inhibitor", "negative trial", "discontinued"] },
  { match: /dsee-crc|functional precision medicine|nct07171554/i, aliases: ["DSEE-CRC", "NCT07171554", "Oncosyne", "patient-derived tumoroid", "drug sensitivity", "functional precision medicine", "metastatic colorectal cancer"] },
  { match: /dellphi-305|tarlatamab.*durvalumab|nct06211036/i, aliases: ["DeLLphi-305", "NCT06211036", "Imdelltra", "Tarlatamab", "Imfinzi", "Durvalumab", "DLL3", "T-cell engager", "ES-SCLC", "small-cell lung cancer"] },
  { match: /volga|durvalumab.*enfortumab|nct04960709/i, aliases: ["VOLGA", "NCT04960709", "Imfinzi", "Durvalumab", "Padcev", "Enfortumab vedotin", "MIBC", "perioperative", "cisplatin-ineligible"] },
  { match: /keynote-b49|endocrine-refractory breast|nct04895358/i, aliases: ["KEYNOTE-B49", "NCT04895358", "Keytruda", "Pembrolizumab", "PD-L1 CPS", "HR-positive", "HER2-negative", "advanced breast cancer"] },
  { match: /fourlight-1|atirmociclib.*fulvestrant|nct06105632/i, aliases: ["FOURLIGHT-1", "NCT06105632", "Atirmociclib", "Fulvestrant", "CDK4", "CDK4/6 inhibitor", "HR-positive", "HER2-negative", "breast cancer"] },
  { match: /capitello-281|pten-deficient.*mhspc|nct04493853/i, aliases: ["CAPItello-281", "NCT04493853", "Capivasertib", "Truqap", "Abiraterone", "PTEN", "mHSPC", "prostate cancer", "ADT"] },
  { match: /keynote-866|energize|perioperative pd-1 mibc|nct03924856|nct03661320/i, aliases: ["KEYNOTE-866", "ENERGIZE", "NCT03924856", "NCT03661320", "Keytruda", "Opdivo", "Pembrolizumab", "Nivolumab", "MIBC", "negative trial"] },
  { match: /starboard|encorafenib.*binimetinib.*pembrolizumab|nct04657991/i, aliases: ["STARBOARD", "KEYNOTE-B80", "NCT04657991", "Braftovi", "Mektovi", "Keytruda", "BRAF V600", "melanoma"] },
  { match: /talent.*trastuzumab deruxtecan|low-pcr phase ii|nct04553770/i, aliases: ["TALENT", "NCT04553770", "Enhertu", "T-DXd", "HER2-low", "early breast cancer", "pCR"] },
  { match: /dewi.*dostarlimab|gastric.*watch-and-wait|nct06059495/i, aliases: ["DEWI", "GERCOR-GONO", "NCT06059495", "Jemperli", "Dostarlimab", "dMMR", "MSI-H", "gastric cancer", "GEJ", "watch and wait"] },
  { match: /who global ncd inequality|cancer-screening gaps|who cancer-screening inequality/i, aliases: ["WHO", "State of inequality", "cervical cancer screening", "screening equity", "rural women", "poorest quintile", "DHS", "STEPS", "health inequality monitoring"] },
  { match: /dostarlimab|jemperli|azur-1|nct05723562|nct04165772/i, aliases: ["Jemperli", "Dostarlimab", "AZUR-1", "NCT05723562", "NCT04165772", "dMMR", "MSI-H", "rectal cancer", "organ preservation", "non-operative management"] },
  { match: /ema october 2026 oncology|october chmp oncology|mylotarg|talvey|truqap/i, aliases: ["EMA", "CHMP", "Rasonque", "Talvey", "Talquetamab", "Tukysa", "Ibrance", "Palbociclib", "Truqap", "Capivasertib", "Mylotarg", "Gemtuzumab ozogamicin", "multiple myeloma", "pediatric AML", "withdrawal", "non-recommendation"] },
  { match: /anktiva|nogapendekin|quilt-3\.032|nct03022825|papillary-only.*nmibc/i, aliases: ["Anktiva", "Nogapendekin alfa inbakicept-pmln", "N-803", "QUILT-3.032", "NCT03022825", "BCG", "NMIBC", "papillary-only"] },
  { match: /neonipiga|nct04006262|nivolumab.*ipilimumab.*gastric/i, aliases: ["NEONIPIGA", "NCT04006262", "Opdivo", "Yervoy", "dMMR", "MSI-H", "gastric cancer", "GEJ", "organ preservation"] },
  { match: /rectal-cancer organ preservation|watch-and-wait qol|nct02363374|nct03561142/i, aliases: ["Watch and wait", "Total neoadjuvant therapy", "TNT", "Rectal cancer", "TME", "NCT02363374", "NCT03561142", "quality of life"] },
  { match: /neoadjuvant sabr.*vena-cava|rcc ivc-thrombus|nct02473536/i, aliases: ["NCT02473536", "RCC", "IVC thrombus", "vena cava thrombectomy", "SABR", "SBRT", "nephrectomy"] },
  { match: /who-asco global|global cancer-care quality partnership/i, aliases: ["WHO", "ASCO", "quality cancer care", "oncology workforce", "clinical trial access", "Member States"] },
  { match: /talapro-3|talazoparib-enzalutamide-talapro3|nct04821622/i, aliases: ["TALAPRO-3", "NCT04821622", "Talzenna", "Xtandi", "Talazoparib", "Enzalutamide", "mAPMN/S", "mHSPC", "mCSPC", "HRR"] },
  { match: /magnetismm-32|elranatamab.*standard regimens|nct06152575/i, aliases: ["MagnetisMM-32", "NCT06152575", "Elrexfio", "Elranatamab", "BCMA", "multiple myeloma", "EloPd", "PVd", "Kd"] },
  { match: /zz-first|nct04332744/i, aliases: ["ZZ-FIRST", "Talzenna", "Xtandi", "Talazoparib", "Enzalutamide", "NCT04332744", "mHNPC", "HRR-unselected"] },
  { match: /camrelizumab induction-consolidation|camrelizumab.*limited-stage|chictr2000032275/i, aliases: ["Camrelizumab", "ChiCTR2000032275", "LS-SCLC", "limited-stage SCLC", "chemoradiotherapy", "CRT"] },
  { match: /ifinatamab deruxtecan|i-dxd|ideate-lung0[12]|nct05280470|nct06203210/i, aliases: ["Ifinatamab deruxtecan", "I-DXd", "DS-7300", "MK-2400", "IDeate-Lung01", "IDeate-Lung02", "NCT05280470", "NCT06203210", "B7-H3", "SCLC"] },
  { match: /nrg-br002|metastasis-directed ablation.*breast|nct02364557/i, aliases: ["NRG-BR002", "NCT02364557", "SBRT", "oligometastatic breast cancer", "metastasis-directed therapy"] },
  { match: /atomic|atezolizumab.*mfolfox6|nct02912559/i, aliases: ["ATOMIC", "NCT02912559", "Tecentriq", "Tecentriq Hybreza", "dMMR", "MSI-H", "colon cancer"] },
  { match: /olaparib.*tremelimumab|tremelimumab.*olaparib|nct02571725|germline brca.*ovarian/i, aliases: ["Olaparib", "Tremelimumab", "NCT02571725", "BRCA1", "BRCA2", "ovarian cancer", "negative trial"] },
  { match: /disitamab.*tislelizumab|tislelizumab.*disitamab|nct05495724|erbb2-positive.*nmibc/i, aliases: ["Disitamab vedotin", "Tislelizumab", "NCT05495724", "ERBB2", "HER2", "NMIBC", "bladder preservation"] },
  { match: /nivolumab/i, aliases: ["Opdivo"] },
  { match: /pembrolizumab/i, aliases: ["Keytruda"] },
  { match: /sevabertinib|hyrnuo|soho-01/i, aliases: ["Hyrnuo", "BAY 2927088", "SOHO-01", "HER2", "ERBB2"] },
  { match: /imlunestrant|inluriyo|ember-3/i, aliases: ["Inluriyo", "EMBER-3", "ESR1", "Guardant360 CDx", "Verzenio"] },
  { match: /epcore dlbcl-2|epcoritamab.*r-chop|nct05578976/i, aliases: ["EPCORE DLBCL-2", "Epcoritamab", "Epkinly", "Tepkinly", "NCT05578976", "DLBCL", "R-CHOP"] },
  { match: /rainfol-01|rinatabart sesutecan|rina-s|gen1184|nct05579366/i, aliases: ["RAINFOL-01", "Rina-S", "Rinatabart sesutecan", "GEN1184", "NCT05579366", "FRalpha", "ovarian cancer"] },
  { match: /roads intraoperative gammatile|roads gammatile|cesium-131 tile-based/i, aliases: ["ROADS", "GammaTile", "NCT04365374", "Cesium-131", "TBRT", "brain metastases"] },
  { match: /saffron savolitinib-osimertinib|saffron us filing|saffron us\/eu\/japan|nct05261399/i, aliases: ["SAFFRON", "NCT05261399", "Orpathys", "Savolitinib", "Tagrisso", "Osimertinib", "MET", "EMA", "MHLW", "European Union", "Japan"] },
  { match: /virage|vcn-01|zabilugene almadenorepvec|nct05673811/i, aliases: ["VIRAGE", "VCN-01", "Zabilugene almadenorepvec", "NCT05673811", "oncolytic adenovirus", "pancreatic cancer"] },
  { match: /urare-seq|urine cell-free rna|bladder cancer detection|s41591-026-04673-3/i, aliases: ["uRARE-seq", "urine cfRNA", "bladder cancer", "liquid biopsy", "BCG response", "minimal residual disease"] },
  { match: /optune pax|panova-3|tumor treating fields|nct03377491/i, aliases: ["Optune Pax", "PANOVA-3", "Tumor Treating Fields", "TTFields", "NCT03377491", "pancreatic cancer", "Japan MHLW"] },
  { match: /rezilient3|zipalertinib|nct05973773/i, aliases: ["REZILIENT3", "Zipalertinib", "NCT05973773", "CLN-081", "TAS6417", "EGFR exon 20 insertion", "RTOR", "rolling NDA"] },
  { match: /aztound|astx030|azacitidine-cedazuridine|nct04256317/i, aliases: ["AZTOUND", "ASTX030", "NCT04256317", "oral azacitidine", "cedazuridine", "MDS", "CMML"] },
  { match: /alliance a071801|fractionated postoperative radiosurgery/i, aliases: ["Alliance A071801", "LBA 01", "fractionated SRS", "brain metastases"] },
  { match: /nrg-cc009|focused radiosurgery for sclc/i, aliases: ["NRG-CC009", "LBA 02", "SRS", "HA-WBRT", "memantine", "small-cell lung cancer"] },
  { match: /pace-a|five-fraction sbrt versus prostatectomy/i, aliases: ["PACE-A", "NCT01584258", "SBRT", "prostatectomy", "localized prostate cancer"] },
  { match: /soft preop|pancreatic sbrt versus chemoradiotherapy/i, aliases: ["SOFT Preop", "LBA 08", "SBRT", "pancreatic cancer", "chemoradiotherapy"] },
  { match: /advance aumolertinib|aumolertinib|almonertinib|chictr2000040590/i, aliases: ["ADVANCE", "Aumolertinib", "Almonertinib", "ChiCTR2000040590", "EGFR", "Radiotherapy"] },
  { match: /lirafugratinib|lyrfigtu|nct04526106|refocus/i, aliases: ["Lirafugratinib", "Lyrfigtu", "RLY-4008", "REFOCUS", "NCT04526106", "FGFR2"] },
  { match: /belzutifan.*lenvatinib|welireg.*lenvima|litespark-011|nct04586231/i, aliases: ["Welireg", "Lenvima", "LITESPARK-011", "NCT04586231", "HIF-2 alpha", "clear-cell RCC"] },
  { match: /iarc lung-cancer screening|iarc ldct evaluation|nejmsb2608211|volume 21/i, aliases: ["IARC Volume 21", "LDCT", "lung cancer screening", "NEJMsb2608211", "chest radiography"] },
  { match: /fda final cell and gene therapy potency|fda cgt potency guidance|potency assurance strategy|fda-2023-d-4299/i, aliases: ["FDA", "CBER", "cell therapy", "gene therapy", "CGT", "potency assurance", "manufacturing quality", "lot release", "FDA-2023-D-4299"] },
  { match: /nhs-galleri|galleri|mced|nct05611632|pathfinder 2|nct05155605/i, aliases: ["NHS-Galleri", "Galleri", "MCED", "NCT05611632", "PATHFINDER 2", "NCT05155605", "PMA", "FDA advisory panel"] },
  { match: /eagle ai|esophageal-cancer detection|noncontrast ct|chictr2300074806/i, aliases: ["EAGLE", "Esophageal AI", "Noncontrast CT", "LDCT", "ChiCTR2300074806"] },
  { match: /ema september 2026 oncology chmp|gevalka|ensartinib|lifyorli|relacorilant|sepalna|senaparib|pebrilzo|zinmyleo|trilaciclib/i, aliases: ["CHMP", "Gevalka", "Ensartinib", "Lifyorli", "Relacorilant", "Sepalna", "Senaparib", "Pebrilzo", "Zinmyleo", "Trilaciclib"] },
  { match: /anbenitamab|hb1801|kn026|erbb2/i, aliases: ["KN026", "HB1801", "ERBB2"] },
  { match: /etentamig|cervino|bcma|nct06158841/i, aliases: ["CERVINO", "BCMA", "ABBV-383", "NCT06158841", "IMS 2026"] },
  { match: /gedatolisib|revtorpyk/i, aliases: ["Revtorpyk"] },
  { match: /daraxonrasib|rasonque|rasolute/i, aliases: ["Rasonque", "RMC-6236", "RASolute 302"] },
  { match: /zanidatamab|ziihera|tislelizumab|tevimbra|herizon-gea/i, aliases: ["Ziihera", "Tevimbra", "HERIZON-GEA-01"] },
  { match: /iberdomide|zenbexus|excaliber-rrmm|nct04975997/i, aliases: ["Zenbexus", "IberDd", "EXCALIBER-RRMM", "NCT04975997", "IMS 2026"] },
  { match: /pluvicto|lutetium|vipivotide|psma/i, aliases: ["Pluvicto", "Lu-PSMA-617", "Locametz"] },
  { match: /zidesamtinib|jideytro/i, aliases: ["Jideytro"] },
  { match: /neladalkib|nelkarmi|nvl-655|alkove-1|nct05384626/i, aliases: ["Nelkarmi", "NVL-655", "ALKOVE-1", "NCT05384626", "ALK-positive NSCLC"] },
  { match: /enfortumab vedotin|padcev/i, aliases: ["Padcev"] },
  { match: /durvalumab/i, aliases: ["Imfinzi"] },
  { match: /atezolizumab/i, aliases: ["Tecentriq"] },
  { match: /cemiplimab/i, aliases: ["Libtayo"] },
  { match: /isatuximab|sarclisa/i, aliases: ["Sarclisa", "Sarclisa Escena"] },
  { match: /cretostimogene|cg0070/i, aliases: ["CG0070"] },
  { match: /giredestrant|wilserdly|evera breast|lidera breast|nct05306340|nct04961996/i, aliases: ["Wilserdly", "evERA Breast Cancer", "lidERA Breast Cancer", "NCT05306340", "NCT04961996", "ESR1", "oral SERD", "FoundationOne Liquid CDx"] },
  { match: /bezuclastinib|ekitna|peak gist|nct05208047/i, aliases: ["Ekitna", "bezuclastinib", "PEAK", "NCT05208047", "CGT9486", "sunitinib", "advanced GIST"] },
  { match: /pivot-006|nct06111235/i, aliases: ["PIVOT-006", "NCT06111235", "intermediate-risk NMIBC", "surveillance"] },
  { match: /stage ia nsclc surgery|surgery versus sbrt|proximal causal inference|jamasurg.2026.5510/i, aliases: ["SBRT", "sublobar resection", "SEER-Medicare", "proximal causal inference", "stage IA NSCLC"] },
  { match: /intervener|s12913-024-12171-w/i, aliases: ["IARC INTERVENER", "CanScreen5", "screening barriers", "implementation science", "evidence-based interventions"] },
  { match: /covid cancer mortality 54 countries|ijc.70816|42984378/i, aliases: ["IARC", "WHO Mortality Database", "pandemic disruption", "observed versus expected mortality", "PMID 42984378"] },
  { match: /pediatric medical-imaging radiation|medical imaging and pediatric|jama.2026.20441|2857040/i, aliases: ["pediatric CT", "radiation protection", "brain tumor risk", "100 mGy", "JAMA 2026"] },
  { match: /trofuse-015|nct06356311|sac-tmt gastroesophageal/i, aliases: ["TroFuse-015", "NCT06356311", "sacituzumab tirumotecan", "MK-2870", "SKB264", "gastroesophageal adenocarcinoma"] },
  { match: /prism-1|nct06608927|quemliclustat/i, aliases: ["PRISM-1", "NCT06608927", "quemliclustat", "CD73 inhibitor", "metastatic pancreatic cancer", "negative Phase III"] },
  { match: /who cervical-screening coverage|hpv-test coverage|three in five women|104044|42874626/i, aliases: ["cervical screening", "HPV testing", "WHO 2022 estimates", "Lancet Global Health", "PMID 42874626", "Brazil", "New Zealand"] },
  { match: /selpercatinib|retevmo|retsevmo/i, aliases: ["Retevmo", "Retsevmo"] },
  { match: /tregzi|orca-t/i, aliases: ["Tregzi", "Orca-T"] },
  { match: /palbociclib/i, aliases: ["Ibrance"] },
  { match: /tucatinib|her2climb-05|nct05132582/i, aliases: ["Tukysa", "HER2CLIMB-05", "NCT05132582"] },
  { match: /pirtobrutinib|jaypirca|bruin cll-313|nct05023980/i, aliases: ["Jaypirca", "Pirtobrutinib", "BRUIN CLL-313", "NCT05023980", "CLL", "SLL", "BTK"] },
  { match: /trastuzumab deruxtecan|t-dxd/i, aliases: ["Enhertu"] },
  { match: /pertuzumab/i, aliases: ["Perjeta"] },
  { match: /pemigatinib/i, aliases: ["Pemazyre"] },
  { match: /amivantamab/i, aliases: ["Rybrevant"] },
  { match: /niraparib/i, aliases: ["Zejula", "Akeega"] },
  { match: /abiraterone/i, aliases: ["Zytiga", "Akeega"] },
  { match: /sacituzumab govitecan|trodelvy/i, aliases: ["Trodelvy"] },
  { match: /rusfertide/i, aliases: ["PTG-300"] },
  { match: /camizestrant|etcamah/i, aliases: ["AZD9833", "Etcamah"] },
  { match: /ivonescimab|harmoni/i, aliases: ["SMT112", "AK112", "PD-1", "VEGF", "HARMONi"] },
  { match: /can-2409/i, aliases: ["aglatimagene besadenovec"] },
  { match: /intismeran autogene cevumeran|personalized mrna neoantigen therapy/i, aliases: ["mRNA-4157", "V940"] },
  { match: /talentop|liver resection after atezolizumab\/bevacizumab/i, aliases: ["NCT04649489", "Tecentriq", "Avastin"] }
];

function buildSearchText(...parts) {
  const text = parts.filter(Boolean).join(" ");
  const aliases = portfolioAliasRules
    .filter(rule => rule.match.test(text))
    .flatMap(rule => rule.aliases);
  return `${text} ${aliases.join(" ")}`.trim().toLowerCase();
}

const fallbackPortfolioEntries = buildPortfolioEntries();

function buildPortfolioEntries() {
  let order = 0;
  const entries = [];

  treatments.forEach(item => {
    entries.push({
      id: `treatment:${item.id}`,
      baseId: item.id,
      lane: "treatment",
      laneLabel: "Treatment explorer",
      order: order++,
      title: item.name,
      subtitle: `${item.short} · ${item.cancer} · ${item.setting}`,
      organization: item.company,
      snapshot: `${item.phase} · ${item.impact}`,
      summary: item.benefit,
      headline: `${item.headline} · ${item.headlineNote}`,
      statusLabel: item.indiaLabel,
      badges: [item.phase, item.impact, item.indiaLabel],
      searchText: buildSearchText(item.name, item.short, item.cancer, item.setting, item.company, item.phase, item.impact, item.headline, item.headlineNote, item.benefit, item.safety),
      route: { view: "treatments", kind: "detail", id: item.id, label: "Open treatment dossier" },
      sourceLinks: [
        { label: item.sourceLabel || "Primary study", url: item.source },
        ...(item.supportingSources || [])
      ],
      sections: [
        ["Cancer and setting", `${item.cancer} · ${item.setting}`],
        ["Manufacturer / organization", item.company],
        ...(item.detailSections || []),
        ["Measured effect", `${item.headline}. ${item.headlineNote}`, "wide"],
        ["Clinical meaning", item.benefit, "wide"],
        ["Safety and burden", item.safety, "wide"],
        ["Cost and India access", `${item.cost}. ${item.indiaPrice} ${item.indiaCaveat}`, "wide"],
        ["Launch / market status", `${item.launch}. ${item.indiaLabel}`],
        ["Current limitation", item.limitations, "wide"]
      ]
    });
  });

  asco2025Followup.forEach(item => {
    entries.push({
      id: `followup:${item.id}`,
      baseId: item.id,
      lane: "followup",
      laneLabel: "ASCO 2025 follow-up",
      order: order++,
      title: item.program,
      subtitle: `${item.trial} · ${item.cancer}`,
      organization: item.company,
      snapshot: item.currentMilestone,
      summary: item.assessment,
      headline: item.effect,
      statusLabel: item.statusLabel,
      badges: [item.statusLabel, item.cancer],
      searchText: buildSearchText(item.program, item.trial, item.cancer, item.company, item.statusLabel, item.ascoSignal, item.currentMilestone, item.effect, item.assessment, item.safety, item.cost),
      route: { view: "followup", kind: "followup", id: item.id, label: "Open follow-up dossier" },
      sourceLinks: [
        { label: "ASCO-era evidence", url: item.conferenceSource },
        { label: "Current-status source", url: item.currentSource },
        item.secondarySource ? { label: "Additional verification", url: item.secondarySource } : null
      ].filter(Boolean),
      sections: [
        ["Trial design", item.design],
        ["Population / sample", item.population],
        ["Comparator", item.comparator],
        ["Measured effect", item.effect, "wide"],
        ["Current milestone", item.currentMilestone],
        ["What changed after ASCO", item.evidenceDelta, "wide"],
        ["Regional status", `US: ${item.us} Europe: ${item.eu} India: ${item.india}`, "full"],
        ["Safety and burden", item.safety, "wide"],
        ["Cost / procurement", item.cost || "Not reported or verified"],
        ["Next verifiable decision point", item.nextDecision],
        ["Evidence confidence", item.confidence]
      ]
    });
  });

  watchlistSignals.forEach(item => {
    entries.push({
      id: `watchlist:${item.id}`,
      baseId: item.id,
      lane: "watchlist",
      laneLabel: "Watchlist & systems",
      order: order++,
      title: item.title,
      subtitle: `${item.category} · ${item.cancer} · ${item.geography}`,
      organization: item.organization,
      snapshot: `${item.statusLabel} · ${item.date}`,
      summary: item.whyMatters,
      headline: item.effect,
      statusLabel: item.statusLabel,
      badges: [item.statusLabel, item.category, item.geography],
      searchText: buildSearchText(item.title, item.short, item.category, item.cancer, item.geography, item.organization, item.issue, item.effect, item.decisionImpact, item.whyMatters),
      route: { view: "watchlist", kind: "watchlist", id: item.id, label: "Open watchlist dossier" },
      sourceLinks: [
        { label: "Source", url: item.source },
        item.secondarySource ? { label: "Secondary check", url: item.secondarySource } : null
      ].filter(Boolean),
      sections: [
        ["Issue", item.issue],
        ["Population / sample", item.population],
        ["Comparator", item.comparator],
        ["Observed effect", item.effect, "wide"],
        ["Why it matters to care", item.whyMatters, "wide"],
        ["Who and where it affects", item.whoAffected, "wide"],
        ["What decision could change", item.decisionImpact, "wide"],
        ["Evidence strength", item.evidenceStrength],
        ["India relevance", item.indiaImpact, "wide"],
        ["Cost / procurement", item.cost],
        ["Current limitation", item.limitations, "wide"],
        ["Next verification milestone", item.nextMilestone],
        ["Verification note", item.verification, "full"]
      ]
    });
  });

  return entries;
}

function portfolioDataset() {
  return state.backendPortfolioEntries || fallbackPortfolioEntries;
}

function syncPortfolioSearchInputs() {
  const globalSearch = $("#global-search");
  if (globalSearch && globalSearch.value !== state.portfolioSearch) globalSearch.value = state.portfolioSearch;
  const localSearch = $("#portfolio-search");
  if (localSearch && localSearch.value !== state.portfolioSearch) localSearch.value = state.portfolioSearch;
}

function portfolioSearchScore(entry, query) {
  if (!query) return 0;
  let score = 0;
  const title = entry.title.toLowerCase();
  const subtitle = entry.subtitle.toLowerCase();
  const organization = entry.organization.toLowerCase();
  if (title === query) score += 140;
  if (title.startsWith(query)) score += 90;
  if (title.includes(query)) score += 70;
  if (subtitle.includes(query)) score += 40;
  if (organization.includes(query)) score += 35;
  query.split(/\s+/).filter(Boolean).forEach(term => {
    if (title.includes(term)) score += 18;
    if (subtitle.includes(term)) score += 12;
    if (organization.includes(term)) score += 10;
    if (entry.searchText.includes(term)) score += 4;
  });
  if (entry.searchText.includes(query)) score += 14;
  return score;
}

function filteredPortfolioEntries() {
  const entries = portfolioDataset();
  const query = state.portfolioSearch.toLowerCase().trim();
  const data = entries.filter(entry =>
    (state.portfolioFilter === "all" || entry.lane === state.portfolioFilter) &&
    (!query || entry.searchText.includes(query))
  );
  return data.sort((a, b) => {
    const scoreDiff = portfolioSearchScore(b, query) - portfolioSearchScore(a, query);
    return scoreDiff || a.order - b.order;
  });
}

function renderPortfolioResult(entry, active) {
  return `<button class="portfolio-result ${active ? "active" : ""}" data-portfolio-select="${entry.id}">
    <div class="portfolio-result-top">
      <span class="portfolio-lane ${entry.lane}">${entry.laneLabel}</span>
      <span class="portfolio-result-status">${entry.statusLabel}</span>
    </div>
    <h4>${entry.title}</h4>
    <p class="company">${entry.organization}</p>
    <p class="portfolio-result-copy">${entry.summary}</p>
    <div class="portfolio-chip-row">${entry.badges.map(badge => `<span class="portfolio-chip">${badge}</span>`).join("")}</div>
    <strong>${entry.snapshot}</strong>
  </button>`;
}

function renderPortfolioDetail(entry) {
  return `
    <div class="portfolio-detail-hero">
      <div>
        <p class="eyebrow">${entry.laneLabel}</p>
        <h3>${entry.title}</h3>
        <p>${entry.subtitle}</p>
      </div>
      <div class="portfolio-detail-actions">
        <button class="button primary" data-portfolio-open="${entry.id}">${entry.route.label}</button>
      </div>
    </div>
    <div class="portfolio-detail-body">
      <div class="detail-kpis">
        <div class="detail-kpi"><span>Verified signal</span><strong>${entry.headline}</strong></div>
        <div class="detail-kpi"><span>Organization</span><strong>${entry.organization}</strong></div>
        <div class="detail-kpi"><span>Current status</span><strong>${entry.statusLabel}</strong></div>
      </div>
      <p class="portfolio-lead">${entry.summary}</p>
      <div class="dossier-grid">
        ${entry.sections.map(([label, value, extra = ""]) => dossierField(label, value, extra)).join("")}
      </div>
      <div class="evidence-ledger">
        <h3>Source ledger</h3>
        ${entry.sourceLinks.map(link => `<a href="${link.url}" target="_blank" rel="noreferrer">${link.label}: ${link.url} ↗</a>`).join("")}
      </div>
    </div>`;
}

function renderPortfolio() {
  syncPortfolioSearchInputs();
  $("#portfolio-type-filter").value = state.portfolioFilter;
  const entries = portfolioDataset();
  const data = filteredPortfolioEntries();
  const counts = entries.reduce((acc, entry) => {
    acc[entry.lane] = (acc[entry.lane] || 0) + 1;
    return acc;
  }, {});
  const sourceCount = state.backendSourceSummary?.sourcesChecked ?? (counts.watchlist || 0);
  const sourceCardLabel = state.backendStatus === "ready"
    ? "Verified source checks"
    : state.backendStatus === "snapshot"
      ? "Verified source records"
      : "Watchlist signals";
  const sourceCardNote = state.backendStatus === "ready"
    ? "Authoritative source coverage available in this session"
    : state.backendStatus === "snapshot"
      ? "Verified source coverage attached to this briefing"
      : "Nonconforming or system-level records";
  const sourceCardIcon = state.backendStatus === "ready"
    ? "API"
    : state.backendStatus === "snapshot"
      ? "WEB"
      : "WL";
  $("#portfolio-metrics").innerHTML = [
    [entries.length, "Verified records", "Searchable across the existing dashboard evidence base", "", "PT", { action: "portfolio-filter", lane: "all", title: "Open all verified portfolio records" }],
    [counts.treatment || 0, "Treatment dossiers", "Direct therapeutic evidence cards", "blue", "TX", { action: "portfolio-filter", lane: "treatment", title: "Open the treatment portfolio records" }],
    [counts.followup || 0, "Follow-up programs", "Conference-to-regulatory tracking", "gold", "FU", { action: "portfolio-filter", lane: "followup", title: "Open the follow-up portfolio records" }],
    [sourceCount, sourceCardLabel, sourceCardNote, "coral", sourceCardIcon, { action: state.backendStatus === "ready" || state.backendStatus === "snapshot" ? "view-anchor" : "portfolio-filter", view: "overview", lane: "watchlist", scroll: "#portfolio-results", title: "Open the source-coverage records for the portfolio" }]
  ].map(([value, label, note, tone, icon, options]) => metricCard(value, label, note, tone, icon, options)).join("");
  $("#portfolio-count").textContent = entries.length;
  $("#portfolio-result-count").textContent = data.length;
  if (!data.length) {
    state.portfolioActiveId = "";
    $("#portfolio-results").innerHTML = `<div class="empty-state"><strong>No portfolio records match that search.</strong><br>Try a company, molecule, cancer type, or reset the lane filter.</div>`;
    $("#portfolio-detail").innerHTML = `<div class="empty-state"><strong>No detail to show.</strong><br>Clear the search or broaden the portfolio lane to restore a verified record.</div>`;
    return;
  }

  if (!data.find(entry => entry.id === state.portfolioActiveId)) state.portfolioActiveId = data[0].id;
  const activeEntry = data.find(entry => entry.id === state.portfolioActiveId) || data[0];
  $("#portfolio-results").innerHTML = data.map(entry => renderPortfolioResult(entry, entry.id === activeEntry.id)).join("");
  $("#portfolio-detail").innerHTML = renderPortfolioDetail(activeEntry);
}

function openPortfolioRoute(id) {
  const entry = portfolioDataset().find(item => item.id === id);
  if (!entry) return;
  showView(entry.route.view);
  window.setTimeout(() => {
    if (entry.route.kind === "detail") openDetail(entry.route.id);
    if (entry.route.kind === "followup") openFollowupDetail(entry.route.id);
    if (entry.route.kind === "watchlist") openWatchlistDetail(entry.route.id);
  }, 120);
}

async function hydratePortfolioBackend() {
  const sources = [
    { url: "/api/portfolio", status: "ready" },
    { url: "/data/portfolio.json", status: "snapshot" }
  ];
  try {
    for (const source of sources) {
      try {
        const response = await fetch(source.url);
        if (!response.ok) continue;
        const contentType = response.headers.get("content-type") || "";
        if (!contentType.includes("json")) continue;
        const payload = await response.json();
        if (Array.isArray(payload.entries) && payload.entries.length) {
          state.backendPortfolioEntries = payload.entries;
          state.backendSourceSummary = payload.sourceSummary || null;
          state.backendStatus = source.status;
          renderPortfolio();
          return;
        }
      } catch (sourceError) {
        console.warn(`Portfolio source failed: ${source.url}`, sourceError);
      }
    }
    throw new Error("Portfolio sources returned no entries");
  } catch (error) {
    console.warn("Portfolio backend unavailable, using local fallback.", error);
    state.backendStatus = "error";
    renderPortfolio();
  }
}

function archiveIndex() {
  return state.editionArchive || { currentEditionId: "", currentEditionLabel: "", editions: [], monthlyHeadlines: [] };
}

function currentMonthBucket() {
  return archiveIndex().monthlyHeadlines[0] || null;
}

function archiveDetail() {
  return state.editionDetails[state.activeEditionId] || null;
}

function currentEditionSummary() {
  const archive = archiveIndex();
  return archive.editions.find(item => item.id === archive.currentEditionId) || archive.editions[0] || null;
}

function morningEditionLabel(editionId) {
  const [year, month, day] = editionId.split("-").map(Number);
  if (!year || !month || !day) return "Current morning edition";
  return `${MONTH_NAMES[month - 1]} ${day} Morning Edition`;
}

function parseDashboardDate(dateValue) {
  const isoMatch = String(dateValue).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) return new Date(Date.UTC(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3])));

  const writtenMatch = String(dateValue).match(/^(\d{1,2}) ([A-Za-z]+) (\d{4})$/);
  if (writtenMatch) {
    const writtenMonth = writtenMatch[2].toLowerCase();
    const month = MONTH_NAMES.findIndex(name => name.toLowerCase().startsWith(writtenMonth));
    if (month >= 0) return new Date(Date.UTC(Number(writtenMatch[3]), month, Number(writtenMatch[1])));
  }

  return new Date(dateValue);
}

function formatDisplayDate(dateValue) {
  if (!dateValue) return "Not dated";
  const parsed = parseDashboardDate(dateValue);
  if (Number.isNaN(parsed.valueOf())) return dateValue;
  return parsed.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function formatCompactDate(dateValue) {
  if (!dateValue) return "Live";
  const parsed = parseDashboardDate(dateValue);
  if (Number.isNaN(parsed.valueOf())) return dateValue;
  return parsed.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

function metricLine(label, value) {
  return `<div class="archive-metric"><span>${label}</span><strong>${value}</strong></div>`;
}

function renderMonthlyHeadlinesPreview() {
  const container = $("#monthly-headlines-preview");
  if (!container) return;
  const month = currentMonthBucket();
  if (!month) {
    container.innerHTML = `<div class="empty-state"><strong>No monthly headline archive yet.</strong><br>Build the newsletter editions to surface the monthly rollup.</div>`;
    return;
  }
  container.innerHTML = `
    <div class="headline-preview-header">
      <strong>${month.monthLabel}</strong>
      <span>${month.highlights.length} retained headlines</span>
      <button class="text-button" type="button" data-view="archive">Open archive</button>
    </div>
    ${month.highlights.slice(0, 4).map(item => `
      <button class="headline-preview-item" data-edition-select="${item.editionId}" data-view="archive">
        <span>${item.tag}</span>
        <strong>${item.title}</strong>
        <p>${item.summary}</p>
        <em>${item.editionLabel}</em>
      </button>
    `).join("")}
  `;
}

function renderCurrentEditionPreview() {
  const container = $("#current-edition-preview");
  if (!container) return;
  const edition = currentEditionSummary();
  const detail = edition ? state.editionDetails[edition.id] || null : null;
  if (!edition) {
    container.innerHTML = `<div class="empty-state"><strong>No current archived edition yet.</strong><br>Build the weekly newsletter snapshot to make today’s state persistent.</div>`;
    return;
  }

  const spotlightLead = detail?.spotlight?.[0] || null;
  container.innerHTML = `
    <div class="current-edition-card">
      <span class="current-edition-label">${edition.preparedLabel}</span>
      <strong>${edition.editionLabel}</strong>
      <p>${edition.summary}</p>
      <div class="current-edition-mini-grid">
        <div>
          <span>Verified records</span>
          <strong>${edition.metrics.verifiedRecords}</strong>
        </div>
        <div>
          <span>Treatments</span>
          <strong>${edition.metrics.treatments}</strong>
        </div>
        <div>
          <span>Approvals</span>
          <strong>${edition.metrics.followupApprovals}</strong>
        </div>
      </div>
      <div class="current-edition-headlines">
        ${(detail?.headlines || []).slice(0, 3).map(item => `
          <div class="current-edition-headline">
            <span>${item.tag}</span>
            <strong>${item.title}</strong>
          </div>
        `).join("") || `<div class="current-edition-headline"><span>Archive</span><strong>Edition detail is still loading.</strong></div>`}
      </div>
      <div class="current-edition-actions">
        <button class="button secondary" type="button" data-edition-select="${edition.id}" data-view="archive">Open newsletter</button>
        ${spotlightLead ? `
          <button class="button ghost current-edition-jump" type="button"
            data-edition-route-view="${spotlightLead.route.view}"
            data-edition-route-kind="${spotlightLead.route.kind}"
            data-edition-route-id="${spotlightLead.route.targetId}">
            Open lead item
          </button>
        ` : ""}
      </div>
    </div>
  `;
}

function renderArchive() {
  const archive = archiveIndex();
  $("#archive-edition-count").textContent = archive.editions.length;
  $("#archive-current-edition-label").textContent = archive.currentEditionLabel
    ? `Current edition · ${archive.currentEditionLabel}`
    : "Current edition";

  const monthContainer = $("#archive-months");
  const editionList = $("#archive-edition-list");
  const detail = $("#archive-detail");
  const selectedLabel = $("#archive-selected-label");

  if (!archive.editions.length) {
    monthContainer.innerHTML = `<div class="empty-state"><strong>No newsletter archive available.</strong><br>Run the edition build to generate monthly headlines and weekly snapshots.</div>`;
    editionList.innerHTML = "";
    detail.innerHTML = `<div class="empty-state"><strong>No edition selected.</strong><br>Archive details will appear here once editions are available.</div>`;
    selectedLabel.textContent = "Choose an edition to open its archived summary";
    return;
  }

  if (!state.activeEditionId || !archive.editions.find(item => item.id === state.activeEditionId)) {
    state.activeEditionId = archive.currentEditionId || archive.editions[0].id;
  }

  monthContainer.innerHTML = archive.monthlyHeadlines.map(month => `
    <div class="archive-month-card">
      <div class="archive-month-header">
        <strong>${month.monthLabel}</strong>
        <span>${month.highlights.length} headlines</span>
      </div>
      <div class="archive-month-list">
        ${month.highlights.slice(0, 4).map(item => `
          <button class="archive-month-item" data-edition-select="${item.editionId}">
            <span>${item.tag}</span>
            <strong>${item.title}</strong>
            <p>${item.editionLabel}</p>
          </button>
        `).join("")}
      </div>
    </div>
  `).join("");

  editionList.innerHTML = archive.editions.map(item => `
    <button class="archive-edition-card ${item.id === state.activeEditionId ? "active" : ""}" data-edition-select="${item.id}">
      <div class="archive-edition-top">
        <span>${item.editionLabel}</span>
        <em>${item.id === archive.currentEditionId ? "Current" : "Archived"}</em>
      </div>
      <strong>${item.summary}</strong>
      <div class="archive-edition-meta">
        ${metricLine("Treatments", item.metrics.treatments)}
        ${metricLine("Approvals", item.metrics.followupApprovals)}
        ${metricLine("Watchlist", item.metrics.watchlistSignals)}
      </div>
    </button>
  `).join("");

  const selected = archiveDetail();
  if (!selected) {
    detail.innerHTML = `<div class="empty-state"><strong>Edition detail is loading.</strong><br>The archived newsletter view will appear here once the edition file is available.</div>`;
    selectedLabel.textContent = "Loading edition";
    return;
  }

  selectedLabel.textContent = `${selected.editionLabel} · archived weekly newsletter`;
  detail.innerHTML = `
    <div class="archive-detail-hero">
      <div>
        <p class="eyebrow">${selected.monthLabel}</p>
        <h3>${selected.editionLabel}</h3>
        <p>${selected.summary}</p>
      </div>
      <div class="archive-detail-stamp">
        <strong>${selected.preparedLabel}</strong>
        <small>${selected.provenance}</small>
      </div>
    </div>
    <div class="archive-metric-grid">
      ${metricLine("Verified records", selected.metrics.verifiedRecords)}
      ${metricLine("Treatment dossiers", selected.metrics.treatments)}
      ${metricLine("Approved follow-up programs", selected.metrics.followupApprovals)}
      ${metricLine("Watchlist signals", selected.metrics.watchlistSignals)}
    </div>
    <div class="dashboard-grid archive-detail-grid">
      <article class="panel span-6 archive-inner-panel">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">Edition headlines</p>
            <h3>What defined this weekly state?</h3>
          </div>
        </div>
        <div class="archive-headline-list">
          ${selected.headlines.map(item => `
            <div class="archive-headline-item">
              <span>${item.tag}</span>
              <strong>${item.title}</strong>
              <p>${item.summary}</p>
            </div>
          `).join("")}
        </div>
      </article>
      <article class="panel span-6 archive-inner-panel">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">Spotlight items</p>
            <h3>What stood out that week</h3>
          </div>
        </div>
        <div class="archive-spotlight-list">
          ${selected.spotlight.map(item => `
            <button class="archive-spotlight-item" data-edition-route-view="${item.route.view}" data-edition-route-kind="${item.route.kind}" data-edition-route-id="${item.route.targetId}">
              <strong>${item.title}</strong>
              <p>${item.subtitle}</p>
            </button>
          `).join("")}
        </div>
      </article>
    </div>
  `;
}

async function openEdition(id) {
  if (!id) return;
  state.activeEditionId = id;
  renderArchive();
  if (state.editionDetails[id]) return;
  try {
    const response = await fetch(`/data/editions/${id}.json`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Edition ${id} not found`);
    state.editionDetails[id] = await response.json();
  } catch (error) {
    state.editionDetails[id] = {
      id,
      editionLabel: id,
      monthLabel: id.slice(0, 7),
      preparedLabel: morningEditionLabel(id),
      summary: "This edition could not be loaded from the static archive.",
      provenance: "Archive fetch failed.",
      metrics: { verifiedRecords: 0, treatments: 0, followupApprovals: 0, watchlistSignals: 0 },
      headlines: [],
      spotlight: []
    };
  }
  renderArchive();
}

async function hydrateEditionArchive() {
  try {
    const response = await fetch("/data/editions/index.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Edition archive unavailable");
    state.editionArchive = await response.json();
    renderMonthlyHeadlinesPreview();
    await openEdition(state.editionArchive.currentEditionId || state.editionArchive.editions[0]?.id || "");
    renderInsights();
  } catch (error) {
    renderMonthlyHeadlinesPreview();
    renderArchive();
    renderInsights();
  }
}

function releaseFingerprint(archive) {
  return [archive?.currentEditionId || "", archive?.generatedAt || ""].join("|");
}

async function checkForDashboardRelease() {
  try {
    const response = await fetch(`/data/editions/index.json?release-check=${Date.now()}`, {
      cache: "no-store",
      headers: { "cache-control": "no-cache" }
    });
    if (!response.ok) return;
    const latestArchive = await response.json();
    if (releaseFingerprint(latestArchive) === embeddedReleaseFingerprint) return;

    const refreshUrl = new URL(window.location.href);
    refreshUrl.searchParams.set("dashboard-release", latestArchive.generatedAt || latestArchive.currentEditionId || Date.now());
    window.location.replace(refreshUrl.toString());
  } catch (error) {
    // A transient offline or CDN error should not interrupt the current dashboard session.
  }
}

function enableAutomaticReleaseRefresh() {
  window.setInterval(checkForDashboardRelease, RELEASE_CHECK_INTERVAL_MS);
  window.addEventListener("focus", checkForDashboardRelease);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") checkForDashboardRelease();
  });
}

function renderMetrics() {
  const statuses = {
    available: treatments.filter(t => t.indiaStatus === "available").length,
    limited: treatments.filter(t => t.indiaStatus === "limited").length,
    "not-launched": treatments.filter(t => t.indiaStatus === "not-launched").length
  };
  $("#india-metrics").innerHTML = [
    [statuses.available, "Available / marketed", "Indication caveat still applies", "", "✓", { action: "treatments-india", indiaStatus: "available", title: "Open the marketed India-access assets" }],
    [statuses.limited, "Import or trial context", "No verified routine domestic launch", "gold", "↗", { action: "treatments-india", indiaStatus: "limited", title: "Open the import or trial-context India-access assets" }],
    [statuses["not-launched"], "Not launched", "No confirmed India date", "coral", "—", { action: "treatments-india", indiaStatus: "not-launched", title: "Open the not-yet-launched India-access assets" }],
    ["₹95.4", "USD conversion rate", "Context only, not market price", "blue", "$", { action: "view-anchor", view: "india", scroll: "#india-table", title: "Open the India access table and pricing context" }]
  ].map(([value, label, note, tone, icon, options]) => metricCard(value, label, note, tone, icon, options)).join("");
}

function metricCard(value, label, note, tone, icon, options = null) {
  const isInteractive = Boolean(options);
  const tag = isInteractive ? "button" : "div";
  const attrs = [];
  if (isInteractive) {
    attrs.push('type="button"');
    attrs.push('class="metric metric-button' + (tone ? ` ${tone}` : "") + '"');
    if (options.action) attrs.push(`data-metric-action="${options.action}"`);
    if (options.view) attrs.push(`data-metric-view="${options.view}"`);
    if (options.kind) attrs.push(`data-metric-kind="${options.kind}"`);
    if (options.id) attrs.push(`data-metric-id="${options.id}"`);
    if (options.lane) attrs.push(`data-metric-lane="${options.lane}"`);
    if (options.indiaStatus) attrs.push(`data-metric-india-status="${options.indiaStatus}"`);
    if (options.followupStatus) attrs.push(`data-metric-followup-status="${options.followupStatus}"`);
    if (options.followupCancer) attrs.push(`data-metric-followup-cancer="${options.followupCancer}"`);
    if (options.watchlistStatus) attrs.push(`data-metric-watchlist-status="${options.watchlistStatus}"`);
    if (options.watchlistCategory) attrs.push(`data-metric-watchlist-category="${options.watchlistCategory}"`);
    if (options.pendingOnly) attrs.push(`data-metric-pending-only="${options.pendingOnly}"`);
    if (options.scroll) attrs.push(`data-metric-scroll="${options.scroll}"`);
    attrs.push(`title="${options.title || `Open the records behind ${label.toLowerCase()}`}"`);
  } else {
    attrs.push(`class="metric ${tone}"`);
  }
  return `<${tag} ${attrs.join(" ")}>
    <div class="metric-top"><span class="metric-label">${label}</span><span class="metric-icon">${icon}</span></div>
    <strong>${value}</strong><small>${note}</small>
  </${tag}>`;
}

function renderInsights() {
  const currentEdition = currentEditionSummary();
  const currentDetail = currentEdition ? state.editionDetails[currentEdition.id] || null : null;
  const hasCurrentBriefing = Boolean(currentEdition && currentDetail);
  const newestTreatmentApproval = treatments
    .filter(item => item.eventDate)
    .sort((a, b) => (Date.parse(b.eventDate) || 0) - (Date.parse(a.eventDate) || 0))[0];
  const routeApproval = currentDetail?.routeSummary?.approval || null;
  const featuredHeadline = currentDetail?.headlines?.[0] || null;
  const featuredWatchlist = watchlistSignals.find(item => item.title === featuredHeadline?.title) || null;
  const featuredFollowup = asco2025Followup.find(item => item.program === featuredHeadline?.title) || null;
  const featuredRoute = featuredWatchlist ? {
    view: "watchlist",
    kind: "watchlist",
    targetId: featuredWatchlist.id
  } : featuredFollowup ? {
    view: "followup",
    kind: "followup",
    targetId: featuredFollowup.id
  } : routeApproval?.route || {
    view: "treatments",
    kind: "detail",
    targetId: newestTreatmentApproval?.id || "tucatinib"
  };
  const featuredTreatment = treatments.find(item => item.id === featuredRoute.targetId) || newestTreatmentApproval || treatments[0];
  const featuredLabel = featuredWatchlist?.title || featuredFollowup?.program || routeApproval?.title || featuredTreatment.name;
  const featuredNote = featuredWatchlist?.statusLabel || featuredFollowup?.currentMilestone || routeApproval?.subtitle || featuredTreatment.launch;
  const approvedCount = asco2025Followup.filter(item => item.status === "approved").length;
  const pendingPrimaryCount = watchlistSignals.filter(item => item.verification.includes("pending")).length;
  const availableCount = treatments.filter(item => item.indiaStatus === "available").length;
  const highImpactCount = treatments.filter(item => item.impactGroup === "high").length;
  const currentMonth = currentMonthBucket();
  const followupApprovalLead = asco2025Followup
    .filter(item => item.status === "approved")
    .map(item => {
      const milestone = item.currentMilestone.split("·").pop()?.trim() || "";
      return {
        title: item.program,
        note: item.currentMilestone,
        view: "followup",
        kind: "followup",
        targetId: item.id,
        date: Date.parse(milestone) || 0
      };
    })
    .sort((a, b) => b.date - a.date)[0];
  const treatmentApprovalLead = treatments
    .filter(item => item.eventDate)
    .map(item => ({
      title: item.name,
      note: item.launch,
      view: "treatments",
      kind: "detail",
      targetId: item.id,
      date: Date.parse(item.eventDate) || 0
    }))
    .sort((a, b) => b.date - a.date)[0];
  const approvalLead = [followupApprovalLead, treatmentApprovalLead]
    .filter(Boolean)
    .sort((a, b) => b.date - a.date)[0] || {
      title: "Perioperative pembrolizumab",
      note: "FDA approval · 12 Jun 2025",
      view: "followup",
      kind: "followup",
      targetId: "keynote689",
      date: Date.parse("2025-06-12") || 0
    };

  const treatmentLead = treatments.find(item => item.id === "tucatinib");
  const accessLead = treatments.find(item => item.id === "pemigatinib");
  const regulatoryLead = asco2025Followup.find(item => item.id === "camizestrant");
  const cautionLead = watchlistSignals.find(item => item.id === "galleri");
  const systemsLead = watchlistSignals.find(item => item.id === "workforce");
  const featuredWhy = featuredWatchlist?.whyMatters || featuredFollowup?.assessment || featuredTreatment.benefit;
  const featuredConstraint = featuredWatchlist?.limitations || featuredFollowup?.adoption || featuredFollowup?.nextDecision || featuredTreatment.indiaCaveat || featuredTreatment.limitations;
  const featuredSignal = featuredWatchlist?.effect || featuredFollowup?.effect || `${featuredTreatment.headline} · ${featuredTreatment.headlineNote}`;
  const featuredDate = featuredWatchlist?.date
    || featuredFollowup?.currentMilestone.split("·").pop()?.trim()
    || featuredTreatment.eventDate;

  const cards = [
    {
      tone: "teal",
      eyebrow: "Newest verified move",
      title: featuredLabel,
      summary: featuredHeadline?.summary || featuredWhy,
      signal: featuredSignal,
      why: featuredWhy,
      constraint: featuredConstraint,
      confidence: featuredWatchlist?.evidenceStrength || featuredFollowup?.confidence || featuredTreatment.impact,
      route: "Open dossier",
      view: featuredRoute.view,
      kind: featuredRoute.kind,
      targetId: featuredRoute.targetId
    },
    {
      tone: "blue",
      eyebrow: "Regulatory divergence",
      title: regulatoryLead.program,
      summary: "One of the most decision-sensitive items is not benefit magnitude alone, but whether regulators agree on when the treatment switch matters.",
      signal: regulatoryLead.currentMilestone,
      why: regulatoryLead.assessment,
      constraint: regulatoryLead.adoption,
      confidence: regulatoryLead.confidence,
      route: "ASCO 2025 follow-up",
      view: "followup",
      kind: "followup",
      targetId: regulatoryLead.id
    },
    {
      tone: "gold",
      eyebrow: "India access pressure",
      title: accessLead.name,
      summary: "Genomics-led first-line precision advances can be clinically relevant yet commercially unreachable without domestic launch and testing capacity.",
      signal: accessLead.indiaPrice,
      why: accessLead.benefit,
      constraint: accessLead.indiaCaveat,
      confidence: accessLead.indiaLabel,
      route: "India access & cost",
      view: "india",
      kind: "detail",
      targetId: accessLead.id
    },
    {
      tone: "coral",
      eyebrow: "Cautionary evidence",
      title: cautionLead.title,
      summary: "Negative or mixed screening evidence matters because non-adoption is also a global oncology decision.",
      signal: cautionLead.effect,
      why: cautionLead.whyMatters,
      constraint: cautionLead.limitations,
      confidence: cautionLead.statusLabel,
      route: "Watchlist & systems",
      view: "watchlist",
      kind: "watchlist",
      targetId: cautionLead.id
    }
  ];

  const rail = [
    {
      label: "Latest verified approval",
      value: approvalLead.title,
      note: approvalLead.note,
      view: approvalLead.view,
      kind: approvalLead.kind,
      targetId: approvalLead.targetId
    },
    {
      label: "System strain that changes access",
      value: systemsLead.title,
      note: systemsLead.effect,
      view: "watchlist",
      kind: "watchlist",
      targetId: systemsLead.id
    },
    {
      label: "High-impact treatment pool",
      value: `${highImpactCount} treatment candidates`,
      note: `${availableCount} already marketed in India`,
      view: "treatments",
      kind: "view"
    },
    {
      label: "Archive continuity",
      value: currentEdition?.editionLabel || "Current edition",
      note: currentMonth ? `${currentMonth.monthLabel} monthly rollup is retained` : "Archive bucket loads when edition data is available",
      view: "archive",
      kind: "view"
    }
  ];

  const actionBoard = [
    {
      label: "Open now",
      title: featuredLabel,
      note: featuredNote,
      summary: featuredHeadline?.title || "Newest verified movement in the briefing",
      view: featuredRoute.view,
      kind: featuredRoute.kind,
      targetId: featuredRoute.targetId
    },
    {
      label: "Decide carefully",
      title: regulatoryLead.program,
      note: regulatoryLead.currentMilestone,
      summary: regulatoryLead.nextDecision,
      view: "followup",
      kind: "followup",
      targetId: regulatoryLead.id
    },
    {
      label: "Do not over-adopt",
      title: cautionLead.title,
      note: cautionLead.statusLabel,
      summary: cautionLead.decisionImpact,
      view: "watchlist",
      kind: "watchlist",
      targetId: cautionLead.id
    }
  ];

  if (hasCurrentBriefing) {
    $("#briefing-headline").textContent = featuredHeadline?.title
      || `${featuredLabel} leads this morning's oncology briefing`;
    $("#briefing-summary").textContent = currentEdition.summary
      || "Start with the move most likely to change care today, the decision still under review, and the signal that still needs restraint.";
    $("#briefing-date-label").textContent = currentEdition.preparedLabel || "Current briefing";
  }
  const sidebarPreparedDate = $("#sidebar-prepared-date");
  if (sidebarPreparedDate && hasCurrentBriefing) {
    sidebarPreparedDate.textContent = currentEdition.preparedLabel || "Prepared date loading";
  }
  const brandEditionDate = $("#brand-edition-date");
  if (brandEditionDate && hasCurrentBriefing) {
    brandEditionDate.textContent = `${currentEdition.editionLabel || "Current"} edition`;
  }
  if (hasCurrentBriefing) {
    $("#briefing-pulse-summary").textContent = "Review the lead development, regulatory decision points, and evidence limitations shaping oncology care.";
    $("#briefing-tag-row").innerHTML = [
      ["Live edition", currentEdition.editionLabel || "Current state"],
      ["Lead headline", featuredLabel],
      ["Decision line", regulatoryLead.program],
      ["Caution line", cautionLead.title]
    ].map(([label, value]) => `<span class="briefing-tag"><strong>${label}</strong>${value}</span>`).join("");
  }

  const primaryAction = $("#briefing-primary-action");
  if (primaryAction) {
    primaryAction.dataset.insightView = featuredRoute.view;
    primaryAction.dataset.insightKind = featuredRoute.kind;
    primaryAction.dataset.insightId = featuredRoute.targetId || "";
    primaryAction.textContent = "Read Dossier";
  }

  if (!hasCurrentBriefing) {
    return;
  }

  $("#briefing-pulse-list").innerHTML = [
    {
      label: "Newest verified move",
      value: featuredLabel,
      note: featuredNote,
      view: featuredRoute.view,
      kind: featuredRoute.kind,
      targetId: featuredRoute.targetId
    },
    {
      label: "Decision under dispute",
      value: regulatoryLead.program,
      note: regulatoryLead.currentMilestone,
      view: "followup",
      kind: "followup",
      targetId: regulatoryLead.id
    },
    {
      label: "System blocker",
      value: systemsLead.title,
      note: systemsLead.statusLabel,
      view: "watchlist",
      kind: "watchlist",
      targetId: systemsLead.id
    }
  ].map(item => `
    <button class="briefing-pulse-item" type="button" data-insight-view="${item.view}" data-insight-kind="${item.kind}" ${item.targetId ? `data-insight-id="${item.targetId}"` : ""}>
      <span>${item.label}</span>
      <strong>${item.value}</strong>
      <p>${item.note}</p>
    </button>
  `).join("");

  $("#briefing-feature-card").innerHTML = `
    <button class="briefing-feature-button" type="button" data-insight-view="${featuredRoute.view}" data-insight-kind="${featuredRoute.kind}" ${featuredRoute.targetId ? `data-insight-id="${featuredRoute.targetId}"` : ""}>
      <span class="briefing-feature-eyebrow">${featuredHeadline?.tag || "Newest verified move"}</span>
      <h3>${featuredLabel}</h3>
      <p>${featuredHeadline?.summary || featuredWhy}</p>
      <div class="briefing-feature-grid">
        <div>
          <span>Why it matters now</span>
          <strong>${featuredWhy}</strong>
        </div>
        <div>
          <span>What still blocks confidence</span>
          <strong>${featuredConstraint}</strong>
        </div>
      </div>
      <div class="briefing-feature-foot">
        <em>${featuredSignal}</em>
        <span>Read full dossier</span>
      </div>
    </button>
  `;

  $("#briefing-action-board").innerHTML = actionBoard.map(item => `
    <button class="briefing-action-card" type="button" data-insight-view="${item.view}" data-insight-kind="${item.kind}" ${item.targetId ? `data-insight-id="${item.targetId}"` : ""}>
      <span>${item.label}</span>
      <strong>${item.title}</strong>
      <p>${item.summary}</p>
      <em>${item.note}</em>
    </button>
  `).join("");

  $("#insight-metrics").innerHTML = [
    [formatCompactDate(featuredDate), "Newest dated move", featuredLabel, "", "NEW", { action: "insight-target", view: featuredRoute.view, kind: featuredRoute.kind, id: featuredRoute.targetId, title: `Open the latest move: ${featuredLabel}` }],
    [currentEdition?.metrics?.verifiedRecords || cards.length, "Verified records live", currentEdition ? `Archived as ${currentEdition.editionLabel}` : "Current edition", "blue", "VR", { action: "portfolio-filter", lane: "all", title: "Open all verified portfolio records" }],
    [availableCount, "India-marketed assets", "Study use may still differ from label", "gold", "IN", { action: "treatments-india", indiaStatus: "available", title: "Open the India-marketed treatment assets" }],
    [pendingPrimaryCount, "Signals still cautionary", "Direct primary capture still pending", "coral", "!", { action: "watchlist-filter", pendingOnly: true, title: "Open the watchlist signals with primary capture still pending" }]
  ].map(([value, label, note, tone, icon, options]) => metricCard(value, label, note, tone, icon, options)).join("");

  $("#insight-grid").innerHTML = cards.map(card => `
    <button class="insight-card ${card.tone}" data-insight-view="${card.view}" data-insight-kind="${card.kind}" ${card.targetId ? `data-insight-id="${card.targetId}"` : ""} title="Open the linked detail">
      <span class="insight-eyebrow">${card.eyebrow}</span>
      <h3>${card.title}</h3>
      <p>${card.summary}</p>
      <div class="insight-body">
        <div class="insight-field">
          <span>Why it matters</span>
          <p>${card.why}</p>
        </div>
        <div class="insight-field">
          <span>Constraint</span>
          <p>${card.constraint}</p>
        </div>
      </div>
      <div class="insight-foot">
        <strong>${card.signal}</strong>
        <em>${card.confidence}</em>
        <span>Open → ${card.route}</span>
      </div>
    </button>
  `).join("");

  $("#insight-rail").innerHTML = rail.map(item => `
    <button class="insight-rail-item" data-insight-view="${item.view}" data-insight-kind="${item.kind}" ${item.targetId ? `data-insight-id="${item.targetId}"` : ""} title="Open linked detail">
      <span>${item.label}</span>
      <strong>${item.value}</strong>
      <p>${item.note}</p>
    </button>
  `).join("");
  renderCurrentEditionPreview();
  renderMonthlyHeadlinesPreview();
}

function renderEvidenceMap() {
  const colors = { high: "#008d86", moderate: "#d8a02f", early: "#e8745d" };
  $("#evidence-map").innerHTML = `
    <div class="map-grid"></div>
    <span class="axis-y">Potential impact</span><span class="axis-x">Evidence maturity</span>
    <span class="map-label high">High</span><span class="map-label low">Low</span>
    <span class="map-label early">Early phase</span><span class="map-label late">Phase III</span>
    ${treatments.map(t => `<button class="bubble" data-detail="${t.id}" title="${t.name}: ${t.impact}"
      style="--x:${8 + t.maturity * .84}%;--y:${13 + t.impactScore * .76}%;--size:${35 + t.impactScore * .23}px;--color:${colors[t.impactGroup]}">${t.short}</button>`).join("")}`;
}

function renderPriorities() {
  const items = [...treatments].sort((a,b) => (b.maturity * .45 + b.impactScore * .55) - (a.maturity * .45 + a.impactScore * .55)).slice(0,5);
  $("#priority-list").innerHTML = items.map((t, i) => `
    <button class="priority-item" data-detail="${t.id}">
      <span class="priority-rank">0${i+1}</span>
      <span><h4>${t.short}</h4><p>${t.phase} · ${t.cancer}</p></span>
      <span class="priority-score">${Math.round(t.maturity * .45 + t.impactScore * .55)}</span>
    </button>`).join("");
}

function renderSignalTable() {
  $("#signal-table").innerHTML = `<table>
    <thead><tr><th>Advance</th><th>Evidence</th><th>Measured value</th><th>Cost</th><th>Impact</th></tr></thead>
    <tbody>${treatments.map(t => `<tr>
      <td class="therapy-cell">
        <button class="therapy-link" type="button" data-detail="${t.id}" aria-label="Open detailed read for ${t.name}">
          <strong>${t.short}</strong><span>${t.company}</span>
        </button>
      </td>
      <td>${t.phase}</td><td><strong>${t.headline}</strong><br><span class="price-note">${t.headlineNote}</span></td>
      <td>${t.cost}</td><td><span class="pill ${formatImpactClass(t.impactGroup)}">${t.impact}</span></td>
    </tr>`).join("")}</tbody>
  </table>`;
}

function populateFilters() {
  const entries = [
    ["#cancer-filter", [...new Set(treatments.map(t => t.cancer))]],
    ["#phase-filter", [...new Set(treatments.map(t => t.phase))]],
    ["#impact-filter", [...new Set(treatments.map(t => t.impact))]]
  ];
  entries.forEach(([selector, values]) => {
    const select = $(selector);
    select.insertAdjacentHTML("beforeend", values.sort().map(v => `<option value="${v}">${v}</option>`).join(""));
  });
}

function filteredTreatments() {
  const cancer = $("#cancer-filter").value;
  const phase = $("#phase-filter").value;
  const impact = $("#impact-filter").value;
  const india = $("#india-filter").value;
  return treatments.filter(t =>
    (cancer === "all" || t.cancer === cancer) &&
    (phase === "all" || t.phase === phase) &&
    (impact === "all" || t.impact === impact) &&
    (india === "all" || t.indiaStatus === india)
  );
}

function renderTreatments() {
  const data = filteredTreatments();
  $("#result-count").textContent = data.length;
  $("#treatment-grid").innerHTML = data.length ? data.map(t => `
    <article class="treatment-card">
      <div class="card-top">
        <span class="cancer-tag">${t.cancer} · ${t.setting}</span>
        <button class="compare-toggle ${state.selected.includes(t.id) ? "selected" : ""}" data-compare="${t.id}">
          ${state.selected.includes(t.id) ? "Selected" : "+ Compare"}
        </button>
      </div>
      <h3>${t.name}</h3><p class="company">${t.company}</p>
      <div class="headline-result"><strong>${t.headline}</strong><span>${t.headlineNote}</span></div>
      <div class="card-meta">
        <div><span>Evidence</span><strong>${t.phase}</strong></div>
        <div><span>Impact</span><strong>${t.impact}</strong></div>
        <div><span>India</span><strong>${t.indiaLabel}</strong></div>
        <div><span>Cost</span><strong>${t.cost}</strong></div>
      </div>
      <div class="card-actions">
        <span class="pill ${t.indiaStatus}">${t.indiaLabel}</span>
        <button class="detail-button" data-detail="${t.id}">View evidence →</button>
      </div>
    </article>`).join("") : `<div class="empty-state"><strong>No advances match these filters.</strong><br>Reset filters or broaden the search.</div>`;
}

function renderIndiaTable() {
  $("#india-table").innerHTML = `<table>
    <thead><tr><th>Advance & company</th><th>India status</th><th>India price reference</th><th>Anticipated launch</th><th>Qualification</th></tr></thead>
    <tbody>${treatments.map(t => `<tr>
      <td class="therapy-cell">
        <button class="therapy-link" type="button" data-detail="${t.id}" aria-label="Open detailed read for ${t.name}">
          <strong>${t.short}</strong><span>${t.company}</span>
        </button>
      </td>
      <td><span class="pill ${t.indiaStatus}">${t.indiaLabel}</span></td>
      <td><span class="price-main">${t.indiaPrice}</span></td>
      <td>${t.launch}</td><td class="launch-note">${t.indiaCaveat}</td>
    </tr>`).join("")}</tbody>
  </table>`;
}

function renderSystems() {
  $("#technology-grid").innerHTML = technologies.map(t => `<article class="technology-card">
    <span>${t.name}</span><strong>${t.metric}</strong><p>${t.text}</p>
  </article>`).join("");
  const bars = [
    ["AI trial matching", 90, "accuracy"],
    ["Computational pathology", 70, "validation"],
    ["ctDNA / MRD", 62, "actionability"],
    ["Routine-lab ML", 50, "prospective proof"]
  ];
  $("#technology-bars").innerHTML = bars.map(([name, value, label]) => `<div class="bar-row">
    <label>${name}</label><div class="bar-track"><div class="bar-fill" style="width:${value}%"></div></div><strong>${label}</strong>
  </div>`).join("");
}

function renderFollowupMetrics() {
  const counts = asco2025Followup.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});
  $("#followup-metrics").innerHTML = [
    [counts.approved || 0, "Reached verified approval", "Verified regimen-specific authorization", "", "✓", { action: "followup-filter", followupStatus: "approved", view: "followup", title: "Open the approved ASCO 2025 follow-up dossiers" }],
    [counts.review || 0, "Under regulatory review", "Outcome remains jurisdiction-dependent", "blue", "R", { action: "followup-filter", followupStatus: "review", view: "followup", title: "Open the under-review ASCO 2025 follow-up dossiers" }],
    [counts.guideline || 0, "Guideline-led pathway", "Label status may differ", "gold", "G", { action: "followup-filter", followupStatus: "guideline", view: "followup", title: "Open the guideline-led ASCO 2025 follow-up dossiers" }],
    [counts.development || 0, "Still developing", "Publication or follow-up without approval", "coral", "↗", { action: "followup-filter", followupStatus: "development", view: "followup", title: "Open the developing ASCO 2025 follow-up dossiers" }]
  ].map(([value, label, note, tone, icon, options]) => metricCard(value, label, note, tone, icon, options)).join("");
  $("#followup-program-count").textContent = asco2025Followup.length;
}

function populateFollowupFilters() {
  const cancers = [...new Set(asco2025Followup.map(item => item.cancer))].sort();
  $("#followup-cancer-filter").insertAdjacentHTML("beforeend", cancers.map(cancer => `<option value="${cancer}">${cancer}</option>`).join(""));
}

function filteredFollowup() {
  const status = $("#followup-status-filter").value;
  const cancer = $("#followup-cancer-filter").value;
  return asco2025Followup.filter(item =>
    (status === "all" || item.status === status) &&
    (cancer === "all" || item.cancer === cancer)
  );
}

function renderFollowup() {
  const statusColors = {
    approved: ["#007f7b", "#dff3ef"],
    review: ["#3f70d8", "#eaf0ff"],
    guideline: ["#a87416", "#fff6dc"],
    development: ["#d15f49", "#fff0eb"]
  };
  const data = filteredFollowup();
  $("#followup-grid").innerHTML = data.length ? data.map(item => {
    const [color, background] = statusColors[item.status];
    return `<article class="followup-card" style="--status-color:${color};--status-bg:${background}">
      <div class="followup-card-top">
        <div><span class="cancer-tag">${item.cancer} · ${item.trial}</span><h4>${item.program}</h4><p class="company">${item.company}</p></div>
        <span class="status-chip">${item.statusLabel}</span>
      </div>
      <div class="milestone-path">
        <div class="milestone"><span>ASCO 2025 signal</span><strong>${item.ascoSignal}</strong></div>
        <div class="path-arrow">→</div>
        <div class="milestone"><span>Current milestone</span><strong>${item.currentMilestone}</strong></div>
      </div>
      <p class="followup-assessment">${item.assessment}</p>
      <div class="followup-links">
        <button class="dossier-button" data-followup-detail="${item.id}">Open full dossier</button>
        <a href="${item.conferenceSource}" target="_blank" rel="noreferrer">ASCO-era source ↗</a>
        <a href="${item.currentSource}" target="_blank" rel="noreferrer">Current-status source ↗</a>
        ${item.secondarySource ? `<a href="${item.secondarySource}" target="_blank" rel="noreferrer">Additional verification ↗</a>` : ""}
      </div>
    </article>`;
  }).join("") : `<div class="empty-state">No programs match these filters.</div>`;
  renderFollowupRegister(data);
}

function openFollowupMetric(status = "all", cancer = "all") {
  showView("followup");
  $("#followup-status-filter").value = status;
  $("#followup-cancer-filter").value = cancer;
  renderFollowup();
  window.setTimeout(() => {
    $("#followup-grid").scrollIntoView({ behavior: "smooth", block: "start" });
  }, 140);
}

function openTreatmentMetric(indiaStatus = "all") {
  showView("treatments");
  ["#cancer-filter", "#phase-filter", "#impact-filter", "#india-filter"].forEach(selector => $(selector).value = "all");
  $("#india-filter").value = indiaStatus;
  renderTreatments();
  window.setTimeout(() => {
    $("#treatment-grid").scrollIntoView({ behavior: "smooth", block: "start" });
  }, 140);
}

function openPortfolioMetric(lane = "all", scrollSelector = "#portfolio-results") {
  state.portfolioSearch = "";
  state.portfolioFilter = lane;
  showView("overview");
  renderPortfolio();
  window.setTimeout(() => {
    const target = $(scrollSelector);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 140);
}

function renderFollowupRegister(data = filteredFollowup()) {
  $("#followup-register").innerHTML = `<table>
    <thead><tr><th>Program</th><th>ASCO evidence</th><th>Effect</th><th>Current pathway</th><th>Regional status</th><th>Next catalyst</th><th></th></tr></thead>
    <tbody>${data.map(item => `<tr>
      <td class="register-program"><strong>${item.program}</strong><span>${item.trial} · ${item.company}</span></td>
      <td>${item.design}<br><span class="price-note">${item.population}</span></td>
      <td class="register-effect"><strong>${item.endpoint}</strong><span>${item.effect}</span></td>
      <td><span class="pill ${item.status === "approved" ? "available" : item.status === "review" ? "neutral" : item.status === "guideline" ? "moderate" : "early"}">${item.statusLabel}</span></td>
      <td><strong>US:</strong> ${item.us}<br><span class="price-note"><strong>India:</strong> ${item.india}</span></td>
      <td>${item.nextDecision}</td>
      <td><button class="dossier-button" data-followup-detail="${item.id}">Dossier</button></td>
    </tr>`).join("")}</tbody>
  </table>`;
}

function openFollowupDetail(id) {
  const item = asco2025Followup.find(entry => entry.id === id);
  const sourceLinks = [
    ["ASCO-era evidence", item.conferenceSource],
    ["Current-status source", item.currentSource],
    item.secondarySource ? ["Additional verification", item.secondarySource] : null
  ].filter(Boolean);
  $("#followup-detail-content").innerHTML = `
    <div class="dossier-summary">
      <p class="eyebrow">${item.cancer} · ${item.trial}</p>
      <h2>${item.program}</h2>
      <p>${item.company}</p>
      <div class="dossier-status-row"><span>${item.statusLabel}</span><span>${item.presentation}</span><span>Verified to ${item.verifiedThrough || "9 June 2026"}</span></div>
    </div>
    <div class="modal-body">
      <div class="dossier-grid">
        ${dossierField("Trial design", item.design)}
        ${dossierField("Population / sample", item.population)}
        ${dossierField("Comparator", item.comparator)}
        ${dossierField("Primary endpoint", item.endpoint)}
        ${dossierField("Measured effect", item.effect, "wide")}
        ${dossierField("Safety and burden", item.safety, "full")}
        ${dossierField("Cost / procurement", item.cost)}
        ${dossierField("What changed after ASCO", item.evidenceDelta, "wide")}
        ${dossierField("Evidence confidence", item.confidence)}
        ${dossierField("Adoption and commercialization constraint", item.adoption, "wide")}
        ${dossierField("Next verifiable decision point", item.nextDecision)}
      </div>
      <div class="regional-grid">
        <div class="region-card"><span>United States</span><p>${item.us}</p></div>
        <div class="region-card"><span>Europe</span><p>${item.eu}</p></div>
        <div class="region-card"><span>India</span><p>${item.india}</p></div>
      </div>
      <div class="evidence-ledger"><h3>Source ledger</h3>
        ${sourceLinks.map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label}: ${url} ↗</a>`).join("")}
      </div>
    </div>`;
  $("#followup-dialog").showModal();
}

function dossierField(label, value, extra = "") {
  return `<div class="dossier-field ${extra}"><span>${label}</span><p>${value || "Not verified"}</p></div>`;
}

function renderFollowupLessons() {
  const lessons = [
    ["01", "Seven programs reached FDA approval; camizestrant reached EU and US accelerated approval", "KEYNOTE-689, MATTERHORN, DESTINY-Breast09, ASCENT-04, C-POST, AMPLITUDE and ATOMIC moved from ASCO evidence to regimen-specific US authorization, while camizestrant reached EU authorization and a US accelerated approval."],
    ["02", "Regulators can diverge", "Camizestrant received a positive EU committee opinion while the US review questioned the clinical meaning of switching before imaging progression."],
    ["03", "Guidelines can precede labels", "ATOMIC influenced NCCN guidance before FDA approved the adjuvant dMMR colon regimen in October 2026, illustrating why guideline and regulatory status must be tracked separately over time."],
    ["04", "Maturation can become approval", "ASCENT-04 advanced from conference signal to NEJM publication and then FDA approval; NIVOPOSTOP produced additional analyses without a verified new label."],
    ["05", "Submission is not approval", "Rusfertide reached priority review, but remains investigational until the regulator issues a decision."]
  ];
  $("#followup-lessons").innerHTML = lessons.map(([number, title, text]) =>
    `<div class="lesson"><b>${number}</b><div><strong>${title}</strong><p>${text}</p></div></div>`
  ).join("");
}

function renderWatchlistMetrics() {
  const primaryPending = watchlistSignals.filter(item => item.verification.includes("pending")).length;
  const conference = watchlistSignals.filter(item => item.status === "conference").length;
  const cautionary = watchlistSignals.filter(item => item.status === "negative").length;
  $("#watchlist-metrics").innerHTML = [
    [watchlistSignals.length, "Material signals added", "Explicitly outside the routine treatment cards", "", "WL", { action: "watchlist-filter", title: "Open all watchlist signals" }],
    [conference, "Conference-only", "Important but not yet fully matured", "blue", "C", { action: "watchlist-filter", watchlistStatus: "conference", title: "Open the conference-only watchlist signals" }],
    [cautionary, "Negative or cautionary", "Non-adoption is also a decision", "coral", "!", { action: "watchlist-filter", watchlistStatus: "negative", title: "Open the negative or cautionary watchlist signals" }],
    [primaryPending, "Primary capture pending", "Direct abstract or full report still needed", "gold", "P", { action: "watchlist-filter", pendingOnly: true, title: "Open watchlist signals with primary capture still pending" }]
  ].map(([value, label, note, tone, icon, options]) => metricCard(value, label, note, tone, icon, options)).join("");
  $("#watchlist-count").textContent = watchlistSignals.length;
}

function populateWatchlistFilters() {
  const categories = [...new Set(watchlistSignals.map(item => item.category))].sort();
  $("#watchlist-type-filter").insertAdjacentHTML("beforeend", categories.map(category => `<option value="${category}">${category}</option>`).join(""));
}

function filteredWatchlist() {
  const type = $("#watchlist-type-filter").value;
  const status = $("#watchlist-status-filter").value;
  return watchlistSignals.filter(item =>
    (type === "all" || item.category === type) &&
    (status === "all" || item.status === status) &&
    (!state.watchlistPendingOnly || item.verification.includes("pending"))
  );
}

function renderWatchlist() {
  const statusColors = {
    approved: ["#18794e", "#e6f6ed"],
    regulatory: ["#6b4fc7", "#f0ebff"],
    published: ["#007f7b", "#dff3ef"],
    conference: ["#3f70d8", "#eaf0ff"],
    negative: ["#d15f49", "#fff0eb"],
    systems: ["#007f7b", "#dff3ef"],
    neutral: ["#556980", "#edf2f6"]
  };
  const data = filteredWatchlist();
  $("#watchlist-grid").innerHTML = data.length ? data.map(item => {
    const [color, background] = statusColors[item.status];
    return `<article class="followup-card" style="--status-color:${color};--status-bg:${background}">
      <div class="followup-card-top">
        <div><span class="cancer-tag">${item.category} · ${item.date}</span><h4>${item.title}</h4><p class="company">${item.organization}</p></div>
        <span class="status-chip">${item.statusLabel}</span>
      </div>
      <div class="milestone-path">
        <div class="milestone"><span>What happened</span><strong>${item.issue}</strong></div>
        <div class="path-arrow">→</div>
        <div class="milestone"><span>Why it matters</span><strong>${item.decisionImpact}</strong></div>
      </div>
      <p class="followup-assessment">${item.whyMatters}</p>
      <div class="followup-links">
        <button class="dossier-button" data-watchlist-detail="${item.id}">Open full note</button>
        <a href="${item.source}" target="_blank" rel="noreferrer">Source ↗</a>
        ${item.secondarySource ? `<a href="${item.secondarySource}" target="_blank" rel="noreferrer">Secondary check ↗</a>` : ""}
      </div>
    </article>`;
  }).join("") : `<div class="empty-state">No watchlist signals match these filters.</div>`;
  renderWatchlistRegister(data);
}

function renderWatchlistRegister(data = filteredWatchlist()) {
  $("#watchlist-register").innerHTML = `<table>
    <thead><tr><th>Signal</th><th>Population / geography</th><th>Observed effect</th><th>Decision change</th><th>India relevance</th><th></th></tr></thead>
    <tbody>${data.map(item => `<tr>
      <td class="register-program"><strong>${item.title}</strong><span>${item.category} · ${item.statusLabel}</span></td>
      <td>${item.population}<br><span class="price-note">${item.geography}</span></td>
      <td class="register-effect"><strong>${item.endpoint}</strong><span>${item.effect}</span></td>
      <td>${item.decisionImpact}</td>
      <td>${item.indiaImpact}</td>
      <td><button class="dossier-button" data-watchlist-detail="${item.id}">Detail</button></td>
    </tr>`).join("")}</tbody>
  </table>`;
}

function openWatchlistDetail(id) {
  const item = watchlistSignals.find(entry => entry.id === id);
  const sourceLinks = [
    ["Source", item.source],
    item.secondarySource ? ["Secondary check", item.secondarySource] : null
  ].filter(Boolean);
  $("#watchlist-detail-content").innerHTML = `
    <div class="dossier-summary">
      <p class="eyebrow">${item.category} · ${item.date}</p>
      <h2>${item.title}</h2>
      <p>${item.organization}</p>
      <div class="dossier-status-row"><span>${item.statusLabel}</span><span>${item.cancer}</span><span>${item.geography}</span></div>
    </div>
    <div class="modal-body">
      <div class="dossier-grid">
        ${dossierField("Issue", item.issue)}
        ${dossierField("Population / sample", item.population)}
        ${dossierField("Comparator", item.comparator)}
        ${dossierField("Endpoint or decision test", item.endpoint)}
        ${dossierField("Observed effect", item.effect, "wide")}
        ${item.safety ? dossierField("Safety", item.safety, "wide") : ""}
        ${dossierField("Why it matters to care", item.whyMatters, "wide")}
        ${dossierField("Who and where it affects", item.whoAffected, "wide")}
        ${dossierField("What decision could change", item.decisionImpact, "wide")}
        ${dossierField("Evidence strength", item.evidenceStrength)}
        ${dossierField("Current limitation", item.limitations, "wide")}
        ${dossierField("India relevance", item.indiaImpact, "wide")}
        ${dossierField("Cost / procurement", item.cost)}
        ${dossierField("Next verification milestone", item.nextMilestone)}
        ${dossierField("Verification note", item.verification, "full")}
      </div>
      <div class="evidence-ledger"><h3>Source ledger</h3>
        ${sourceLinks.map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label}: ${url} ↗</a>`).join("")}
      </div>
    </div>`;
  $("#watchlist-dialog").showModal();
}

function openWatchlistMetric({ status = "all", category = "all", pendingOnly = false } = {}) {
  state.watchlistPendingOnly = pendingOnly;
  showView("watchlist");
  $("#watchlist-type-filter").value = category;
  $("#watchlist-status-filter").value = status;
  renderWatchlist();
  window.setTimeout(() => {
    $("#watchlist-grid").scrollIntoView({ behavior: "smooth", block: "start" });
  }, 140);
}

function openMetricAction(button) {
  const action = button.dataset.metricAction;
  if (action === "followup-filter") {
    openFollowupMetric(
      button.dataset.metricFollowupStatus || "all",
      button.dataset.metricFollowupCancer || "all"
    );
    return;
  }
  if (action === "treatments-india") {
    openTreatmentMetric(button.dataset.metricIndiaStatus || "all");
    return;
  }
  if (action === "portfolio-filter") {
    openPortfolioMetric(button.dataset.metricLane || "all", button.dataset.metricScroll || "#portfolio-results");
    return;
  }
  if (action === "watchlist-filter") {
    openWatchlistMetric({
      status: button.dataset.metricWatchlistStatus || "all",
      category: button.dataset.metricWatchlistCategory || "all",
      pendingOnly: button.dataset.metricPendingOnly === "true"
    });
    return;
  }
  if (action === "insight-target") {
    openInsightTarget(
      button.dataset.metricView,
      button.dataset.metricKind || "view",
      button.dataset.metricId || ""
    );
    return;
  }
  if (action === "view-anchor") {
    if (button.dataset.metricLane) state.portfolioFilter = button.dataset.metricLane;
    showView(button.dataset.metricView || "insights");
    if (state.view === "overview") renderPortfolio();
    window.setTimeout(() => {
      const target = $(button.dataset.metricScroll || "main");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 140);
  }
}

function openInsightTarget(view, kind, id) {
  showView(view);
  if (kind === "detail" && id) {
    window.setTimeout(() => openDetail(id), 120);
  }
  if (kind === "followup" && id) {
    window.setTimeout(() => openFollowupDetail(id), 120);
  }
  if (kind === "watchlist" && id) {
    window.setTimeout(() => openWatchlistDetail(id), 120);
  }
}

function showView(view) {
  state.view = view;
  $$(".view").forEach(el => el.classList.toggle("active", el.id === view));
  $$(".nav-item").forEach(el => el.classList.toggle("active", el.dataset.view === view));
  $("#view-title").textContent = viewTitles[view];
  syncPortfolioSearchInputs();
  if (view === "overview") renderPortfolio();
  if (view === "archive") renderArchive();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openDetail(id) {
  const t = treatments.find(item => item.id === id);
  $("#detail-content").innerHTML = `
    <div class="detail-hero"><p class="eyebrow">${t.cancer} · ${t.phase}</p><h2>${t.name}</h2><p>${t.company}</p></div>
    <div class="modal-body">
      <div class="detail-kpis">
        <div class="detail-kpi"><span>Headline result</span><strong>${t.headline}</strong></div>
        <div class="detail-kpi"><span>Impact assessment</span><strong>${t.impact}</strong></div>
        <div class="detail-kpi"><span>India status</span><strong>${t.indiaLabel}</strong></div>
      </div>
      ${detailSection("Clinical advancement", t.benefit)}
      ${(t.detailSections || []).map(([title, text]) => detailSection(title, text)).join("")}
      ${detailSection("Safety and treatment burden", t.safety)}
      ${detailSection("Cost and India access", `${t.indiaPrice} ${t.indiaCaveat}`)}
      ${detailSection("Why caution remains", t.limitations)}
      <a class="source-link" href="${t.source}" target="_blank" rel="noreferrer">Open ${t.sourceLabel || "primary study"} ↗</a>
      ${(t.supportingSources || []).map(source => `<a class="source-link" href="${source.url}" target="_blank" rel="noreferrer">Open ${source.label} ↗</a>`).join("")}
    </div>`;
  $("#detail-dialog").showModal();
}

function detailSection(title, text) {
  return `<section class="detail-section"><h3>${title}</h3><p>${text}</p></section>`;
}

function toggleCompare(id) {
  if (state.selected.includes(id)) {
    state.selected = state.selected.filter(item => item !== id);
  } else if (state.selected.length < 3) {
    state.selected.push(id);
  }
  renderTreatments();
  updateCompareTray();
}

function updateCompareTray() {
  const selected = state.selected.map(id => treatments.find(t => t.id === id));
  $("#compare-tray").classList.toggle("visible", selected.length > 0);
  $("#compare-names").textContent = selected.length ? selected.map(t => t.short).join(" · ") : "Select treatments";
  $("#open-compare").disabled = selected.length < 2;
}

function openComparison() {
  const selected = state.selected.map(id => treatments.find(t => t.id === id));
  const rows = [
    ["Cancer / setting", t => `${t.cancer}<br><span class="price-note">${t.setting}</span>`],
    ["Company", t => t.company],
    ["Evidence", t => t.phase],
    ["Measured result", t => `<strong>${t.headline}</strong><br><span class="price-note">${t.headlineNote}</span>`],
    ["Impact", t => `<span class="pill ${formatImpactClass(t.impactGroup)}">${t.impact}</span>`],
    ["Safety", t => t.safety],
    ["Cost", t => t.cost],
    ["India price", t => t.indiaPrice],
    ["India access", t => `<span class="pill ${t.indiaStatus}">${t.indiaLabel}</span><br><span class="price-note">${t.indiaCaveat}</span>`],
    ["Key limitation", t => t.limitations]
  ];
  $("#compare-content").innerHTML = `
    <div class="modal-header"><p class="eyebrow">Side-by-side assessment</p><h2>Treatment comparison</h2><p>Cross-trial comparisons are directional because populations, endpoints and follow-up differ.</p></div>
    <div class="modal-body table-wrap"><table class="compare-table">
      <thead><tr><th>Parameter</th>${selected.map(t => `<th>${t.short}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(([label, render]) => `<tr><td><strong>${label}</strong></td>${selected.map(t => `<td>${render(t)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
  $("#compare-dialog").showModal();
}

function handlePortfolioSearchChange(value) {
  state.portfolioSearch = value;
  if (state.portfolioSearch && state.view !== "overview") {
    showView("overview");
  } else {
    renderPortfolio();
  }
}

function bindEvents() {
  document.addEventListener("click", event => {
    const metricButton = event.target.closest("[data-metric-action]");
    const viewButton = event.target.closest("[data-view]");
    const goButton = event.target.closest("[data-go-view]");
    const insightTarget = event.target.closest("[data-insight-view]");
    const detailButton = event.target.closest("[data-detail]");
    const compareButton = event.target.closest("[data-compare]");
    const closeButton = event.target.closest("[data-close-dialog]");
    const followupDetail = event.target.closest("[data-followup-detail]");
    const watchlistDetail = event.target.closest("[data-watchlist-detail]");
    const portfolioSelect = event.target.closest("[data-portfolio-select]");
    const portfolioOpen = event.target.closest("[data-portfolio-open]");
    const editionSelect = event.target.closest("[data-edition-select]");
    const editionRoute = event.target.closest("[data-edition-route-view]");
    if (metricButton) {
      openMetricAction(metricButton);
      return;
    }
    if (editionSelect) {
      showView(editionSelect.dataset.view || "archive");
      openEdition(editionSelect.dataset.editionSelect);
      return;
    }
    if (editionRoute) {
      openInsightTarget(
        editionRoute.dataset.editionRouteView,
        editionRoute.dataset.editionRouteKind || "view",
        editionRoute.dataset.editionRouteId || ""
      );
      return;
    }
    if (insightTarget) {
      openInsightTarget(
        insightTarget.dataset.insightView,
        insightTarget.dataset.insightKind || "view",
        insightTarget.dataset.insightId || ""
      );
      return;
    }
    if (portfolioSelect) {
      state.portfolioActiveId = portfolioSelect.dataset.portfolioSelect;
      renderPortfolio();
      return;
    }
    if (portfolioOpen) {
      openPortfolioRoute(portfolioOpen.dataset.portfolioOpen);
      return;
    }
    if (viewButton) showView(viewButton.dataset.view);
    if (goButton) showView(goButton.dataset.goView);
    if (detailButton) openDetail(detailButton.dataset.detail);
    if (compareButton) toggleCompare(compareButton.dataset.compare);
    if (closeButton) closeButton.closest("dialog").close();
    if (followupDetail) openFollowupDetail(followupDetail.dataset.followupDetail);
    if (watchlistDetail) openWatchlistDetail(watchlistDetail.dataset.watchlistDetail);
  });

  document.addEventListener("dblclick", event => {
    const insightTarget = event.target.closest("[data-insight-view]");
    if (!insightTarget) return;
    openInsightTarget(
      insightTarget.dataset.insightView,
      insightTarget.dataset.insightKind || "view",
      insightTarget.dataset.insightId || ""
    );
  });

  ["#cancer-filter", "#phase-filter", "#impact-filter", "#india-filter"].forEach(selector => {
    $(selector).addEventListener("change", renderTreatments);
  });
  $("#clear-filters").addEventListener("click", () => {
    ["#cancer-filter", "#phase-filter", "#impact-filter", "#india-filter"].forEach(selector => $(selector).value = "all");
    renderTreatments();
  });
  ["#portfolio-search", "#global-search"].forEach(selector => {
    ["input", "change", "search"].forEach(eventName => {
      $(selector).addEventListener(eventName, event => {
        handlePortfolioSearchChange(event.target.value);
      });
    });
  });
  $("#portfolio-type-filter").addEventListener("change", event => {
    state.portfolioFilter = event.target.value;
    renderPortfolio();
  });
  $("#clear-portfolio-search").addEventListener("click", () => {
    state.portfolioSearch = "";
    state.portfolioFilter = "all";
    renderPortfolio();
  });
  document.addEventListener("keydown", event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault(); $("#global-search").focus();
    }
    if (event.key === "Escape") $$("dialog[open]").forEach(dialog => dialog.close());
  });
  $("#clear-compare").addEventListener("click", () => { state.selected = []; renderTreatments(); updateCompareTray(); });
  $("#open-compare").addEventListener("click", openComparison);
  $("#methodology-button").addEventListener("click", () => $("#methodology-dialog").showModal());
  ["#followup-status-filter", "#followup-cancer-filter"].forEach(selector => {
    $(selector).addEventListener("change", renderFollowup);
  });
  $("#reset-followup").addEventListener("click", () => {
    $("#followup-status-filter").value = "all";
    $("#followup-cancer-filter").value = "all";
    renderFollowup();
  });
  ["#watchlist-type-filter", "#watchlist-status-filter"].forEach(selector => {
    $(selector).addEventListener("change", () => {
      state.watchlistPendingOnly = false;
      renderWatchlist();
    });
  });
  $("#reset-watchlist").addEventListener("click", () => {
    state.watchlistPendingOnly = false;
    $("#watchlist-type-filter").value = "all";
    $("#watchlist-status-filter").value = "all";
    renderWatchlist();
  });
}

function init() {
  renderInsights();
  renderMetrics();
  renderPortfolio();
  renderArchive();
  hydratePortfolioBackend();
  hydrateEditionArchive();
  populateFilters();
  renderTreatments();
  renderIndiaTable();
  renderSystems();
  renderFollowupMetrics();
  populateFollowupFilters();
  renderFollowup();
  renderFollowupLessons();
  renderWatchlistMetrics();
  populateWatchlistFilters();
  renderWatchlist();
  $("#rating-guide").innerHTML = ratings.map(([title, text]) => `<div class="rating-item"><h3>${title}</h3><p>${text}</p></div>`).join("");
  bindEvents();
  enableAutomaticReleaseRefresh();
}

init();
