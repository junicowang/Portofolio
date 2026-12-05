/* ============================================================
   Portfolio / Featured Projects (main section).
   Edit this file only. Structure & design stay the same.
   Tips:
     - Each project has a compact card (title, category, short, tech, tags,
       github, demo, metrics) plus a full detail page.
     - dataPrep, eda, insights, challenges, future, recommendations = ARRAY.
     - overview, problem, dataset, methodology, model, results = STRING.
     - All fields are optional; leave blank or remove if unused.
   ============================================================ */
window.DATA = window.DATA || {};

DATA.projects = [
  {
    id: "bigmart-sales",
    title: "BigMart Sales Prediction",
    category: "Machine Learning",
    short: "Regression model that predicts sales per item per BigMart outlet and identifies the variables that most influence sales.",
    tech: ["Python", "Pandas", "Scikit-learn", "Random Forest", "GridSearchCV"],
    tags: ["Regression", "Feature Engineering", "EDA", "Hyperparameter Tuning"],
    github: "https://github.com/junicowang/Bigmart-Sales---Machine-Learning",
    demo: "",
    metrics: [ {v:"1033.95", k:"RMSE"}, {v:"0.607", k:"R²"} ],
    detail: {
      overview: "Built a regression model to predict sales per item per BigMart outlet while identifying the variables that most influence sales, providing a data driven basis for stock, pricing, and product display strategies.",
      problem: "BigMart has extensive sales data but no predictive model for sales at the item and outlet level, and no clarity on the most influential variables. As a result, decisions on stock, pricing, and product display are not fully data driven.",
      dataset: "Historical BigMart data with product attributes (identifier, weight, category, MRP, visibility, fat content), outlet attributes (identifier, size, type, location, establishment year), and the target variable Item_Outlet_Sales.",
      dataPrep: [
        "Imputed Item_Weight using the mean per Item_Identifier to preserve each product's characteristics.",
        "Imputed Outlet_Size using the mode per Outlet_Type.",
        "Standardized Item_Fat_Content into two categories: Low Fat and Regular.",
        "Replaced Item_Visibility values of 0 (implausible for shelved products) with the median per item.",
        "Dropped Item_Identifier and Outlet_Identifier (high cardinality, not informative).",
        "Transformed Outlet_Establishment_Year into Outlet_Age.",
        "Encoding: binary (Item_Fat_Content), label (Outlet_Size, Location_Type, Type), one hot (Item_Type).",
        "Scaling: RobustScaler (Item_Visibility), MinMaxScaler (Item_MRP), StandardScaler (Item_Weight and Outlet_Age)."
      ],
      eda: [
        "The target distribution is right skewed with several high outliers, kept because they are business valid.",
        "Item_MRP shows the strongest positive correlation with sales, with a multimodal pattern reflecting price tiers.",
        "Item_Visibility shows a weak negative correlation, meaning higher visibility does not always translate into higher sales.",
        "Item_Weight and Outlet_Age show low correlation with the target.",
        "Sales distributions differ significantly across Outlet_Type, Outlet_Size, and Outlet_Location_Type.",
        "Item_Fat_Content has almost no effect on sales."
      ],
      methodology: "Data was split 80/20 into train and test sets. Five regression algorithms were compared as baselines: Linear Regression, Ridge, Lasso, Decision Tree, and Random Forest. Random Forest was selected as the best model and then tuned using GridSearchCV with 5 fold cross validation.",
      model: "Tuned Random Forest Regressor with configuration: max_depth=20, max_features='sqrt', min_samples_leaf=2, min_samples_split=2, n_estimators=200. Feature importance is dominated by Item_MRP, followed by Outlet_Type, then Item_Visibility and Item_Weight, then Outlet_Age and Outlet_Location_Type.",
      metrics: [ {v:"1033.95", k:"RMSE"}, {v:"0.607", k:"R²"}, {v:"5", k:"Models"}, {v:"5 fold", k:"CV"} ],
      results: "Random Forest baseline clearly outperformed the linear models (RMSE 1062.56, R² 0.585 versus R² 0.518 for Linear, Ridge, and Lasso), while a single Decision Tree severely overfit (R² 0.176). After GridSearchCV tuning, the final Random Forest reached RMSE 1033.95 and R² 0.607, an improvement over the baseline, with Item_MRP as the most influential feature followed by Outlet_Type.",
      insights: [
        "Price (Item_MRP) is the main driver of sales, not visibility or product weight.",
        "Outlet characteristics (type, size, location) contribute heavily. Sales are shaped more by where a product is sold than by the product itself.",
        "Tree based and ensemble models substantially outperform linear models because the underlying relationships are non linear and involve feature interactions."
      ],
      challenges: [
        "Missing values were sizeable (17 to 28 percent), requiring granular imputation per group rather than a global fill.",
        "Data inconsistencies (Item_Fat_Content) and implausible zero values on Item_Visibility.",
        "Skewed category distributions (Supermarket Type1 and Fruits and Veg dominance) risked biasing the model toward majority classes.",
        "A single Decision Tree severely overfit (R² 0.176).",
        "Final R² is around 0.6, meaning roughly 40 percent of sales variance is unexplained, likely driven by external factors such as promotions, seasonality, and competitors not present in the data."
      ],
      future: [
        "Add external variables such as promotions, discounts, seasonality, and time trends.",
        "Push tuning further with Bayesian or RandomizedSearch and try XGBoost, LightGBM, or Gradient Boosting.",
        "Retrain periodically with fresh data to keep the model relevant.",
        "Revisit label encoding for Outlet_Location_Type and Outlet_Type. If they are nominal, one hot encoding is safer than assuming a false ordering."
      ],
      recommendations: [
        "Adopt tree based or ensemble models for sales prediction and evaluate the model periodically.",
        "Apply data driven pricing strategy. Since Item_MRP is dominant, prices can be tuned per outlet type or location.",
        "Prioritize distribution of top products to high performing outlets (large Supermarket Types), while giving promotional and visibility support to underperforming outlets.",
        "Integrate the model into a decision support system (DSS) for stock, pricing, and product placement."
      ]
    }
  },
  {
    id: "credit-score-deploy",
    title: "Credit Score Classifier (Model Deployment)",
    category: "Machine Learning / MLOps",
    short: "End to end deployment of a credit risk classifier into three tiers (Good, Standard, Poor), from local development to AWS, serving as a decision support tool for credit screening.",
    tech: ["Python", "Scikit-learn", "Random Forest", "MLflow", "Streamlit", "AWS SageMaker", "AWS EC2", "S3"],
    tags: ["Multi-class Classification", "Pipeline", "Model Deployment", "MLOps"],
    github: "https://github.com/junicowang/-Credit-Score-Classifier-",
    demo: "",
    metrics: [ {v:"71.9%", k:"Accuracy"}, {v:"0.69", k:"Macro F1"} ],
    detail: {
      overview: "Built a credit risk classification system that groups customers into three tiers (Good, Standard, Poor) as a decision support tool during the initial screening step at a financial institution. The project spans the full end to end flow from data cleaning and modeling to artifact serialization and cloud deployment on AWS (SageMaker, S3, and EC2).",
      problem: "Classify customer credit risk into three tiers (Good, Standard, Poor) as decision support for early screening, not full automation, because the model is not yet at a level suitable for final decisions without human review.",
      dataset: "25,000 rows of customer credit data with roughly 29 raw columns covering demographics (age, income), loan history (count, types, multi label), payment behavior (delays, arrears), credit profile (mix, utilization, history), and monthly transactional columns. The data is very dirty: odd placeholders such as _______, !@9#%8, and NM, numeric values stored as strings with underscore characters, and implausible outliers such as ages above 8000. The target is imbalanced with Standard dominating (about 53 percent), Poor (about 29 percent), and Good as the minority class (about 17 percent).",
      dataPrep: [
        "Custom DataCleaner to strip characters, replace placeholders with NaN, and cap outliers to NaN.",
        "Parsed credit history duration and applied multi label encoding for loan types.",
        "Preprocessor built on ColumnTransformer with median or mode imputation and StandardScaler for numeric features.",
        "OneHotEncoder for nominal features and OrdinalEncoder for Credit_Mix.",
        "Stratified 80/20 train and test split. Preprocessing fit only on the training set to prevent data leakage."
      ],
      eda: [
        "Target imbalance: Standard about 53 percent, Poor about 29 percent, Good about 17 percent.",
        "Many invalid placeholders across columns that required per feature handling.",
        "Extreme outliers on age and several numeric fields required capping.",
        "Several numeric fields were stored as strings with extra characters, requiring manual parsing."
      ],
      methodology: "5 fold cross validation compared four models using f1_macro scoring, chosen because of the class imbalance. GridSearchCV was applied only to the best model for efficiency. Full workflow: raw CSV, cleaning, split, preprocessing (fit on train only), 4 model comparison via MLflow, tuning of the best model, test set evaluation, serialization of the full artifact into a single .pkl bundle, and inference via a Predictor class.",
      model: "Random Forest was selected from the default comparison (CV f1_macro 0.6975, slightly ahead of XGBoost 0.6849 and LightGBM 0.6845). During tuning, max_depth was deliberately capped at 10 to keep the model deployable (around 15 MB). This trade off lowered the CV score to 0.6719 while still delivering strong test set performance.",
      metrics: [ {v:"71.9%", k:"Accuracy"}, {v:"0.69", k:"Macro F1"}, {v:"0.61", k:"F1 Good"}, {v:"~15 MB", k:"Model Size"} ],
      results: "The final model reached 71.9 percent accuracy and about 0.69 macro F1 on the test set, with the Good minority class as the weakest (F1 0.61). The full artifact (model, preprocessor, label encoder, cleaner) was serialized into a single .pkl bundle, served via Streamlit locally, then retrained on SageMaker, stored on S3, and served publicly from EC2.",
      insights: [
        "Top features by Random Forest importance: Outstanding_Debt, Interest_Rate, Credit_Mix, and Delay_from_due_date, matching credit domain intuition.",
        "The most valuable technical takeaway: a clean pipeline (train only fit, single bundle artifact serialization) matters far more for system reliability than chasing higher accuracy alone.",
        "Class imbalance makes plain accuracy misleading, which is why f1_macro is the more appropriate metric."
      ],
      challenges: [
        "The dataset was very dirty with different noise patterns per column.",
        "Class imbalance made plain accuracy misleading.",
        "Trade off between accuracy and model size for deployment.",
        "Real world environment mismatch during cloud deployment. SageMaker was trained on scikit-learn 1.7.2 while EC2 defaults installed 1.9.0. The model failed to load until versions were aligned manually."
      ],
      future: [
        "Handle class imbalance with techniques such as SMOTE or class weighting to lift F1 for the Good class.",
        "Add feature engineering based on financial ratios (for example debt to income) to strengthen domain signals.",
        "Introduce CI/CD and environment locking (for example via Docker or pinned requirements.txt) so cloud deployment is reproducible and free of version mismatches.",
        "Add data drift and model performance monitoring for scheduled retraining."
      ],
      recommendations: [
        "Use the model as decision support during early screening, not as a replacement for final human judgment.",
        "Prioritize human review on cases whose predicted class probabilities are close to the decision boundary.",
        "Standardize the environment (library versions and containers) before shipping the model to production.",
        "Integrate the model into the credit analyst workflow as a filtering layer, with periodic performance monitoring."
      ]
    }
  },
  {
    id: "insurance-claims-forecast",
    title: "Individual Health Insurance Claims Analysis & Forecast",
    category: "Machine Learning / Forecasting",
    short: "Analyzed claim cost drivers and forecasted health insurance claims through end of 2026 for AXA Financial Indonesia (Data Science Competition ITB 2026).",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
    tags: ["Regression", "Forecasting", "GLM", "Feature Engineering"],
    github: "https://github.com/junicowang/Prediksi-Klaim-Asuransi-Kesehatan-Individu",
    demo: "",
    metrics: [ {v:"10.8", k:"MAPE (trend)"}, {v:"Rp155.3B", k:"2026 Projection"} ],
    detail: {
      overview: "Analyzed drivers of individual health insurance claims and forecasted the trend through end of 2026 for AXA Financial Indonesia (Data Science Competition ITB 2026). The project frames claims through an actuarial three measure view (frequency, severity, and nominal per policy) to connect model output to concrete business levers.",
      problem: "Individual health insurance claims rose about 25.5 percent in January to June 2025 versus the same period in 2024. Continued growth forces premium hikes, which makes the product less affordable. This project identifies what drives claim costs the most and projects the trend through end of 2026 as a basis for risk selection, prevention programs, and premium planning.",
      dataset: "Policy data (4,096 policies, 6 columns of customer profile) and claim data (4,627 claims, 13 columns) covering care type, diagnosis (ICD code), hospital location, care dates, and claim amount, spanning January 2024 to July 2025.",
      dataPrep: [
        "Data type checks, missing values, duplicates, outliers, and zero amount claims handled with business logic.",
        "Feature engineering: customer age, Length of Stay, policy tenure, disease group (ICD chapter), claim month, and domicile.",
        "Monthly time series aggregation for the trend model.",
        "Group aware cross validation per policy to prevent leakage between train and validation."
      ],
      eda: [
        "Costs are highly concentrated: top 10 percent of policies produce 57 percent of total claim nominal.",
        "Inpatient care is 49 percent of claim count but 74 percent of total nominal.",
        "Singapore hospitals are 22 percent of claims but 50 percent of total nominal.",
        "Cancer (ICD chapter C) is 20 percent of claims and 30 percent of nominal.",
        "Customers aged 60 and above are 49 percent of claims and 63 percent of nominal.",
        "Monthly claims are stable, so 2026 is projected close to the last 12 months."
      ],
      methodology: "Three measure actuarial framework: Frequency (how often claims occur), Severity (cost per claim), and Nominal per policy (Frequency times Severity). For each measure, at least two models were compared with appropriate validation. GroupKFold per policy for severity. KFold for frequency and nominal. Rolling origin cross validation for the monthly trend model, compared against a 6 month moving average baseline. Metric for the trend model was MAPE (the official competition metric).",
      model: "Severity: Random Forest (R² 0.47 with feature engineering, up from 0.13 without). Frequency: Poisson GLM. Nominal per policy: Tweedie GLM. Monthly trend: Random Forest for frequency and Linear Regression for severity, with ensemble MAPE 10.8 versus baseline 11.5.",
      metrics: [ {v:"10.8", k:"MAPE (trend)"}, {v:"11.5", k:"Baseline MAPE"}, {v:"0.47", k:"R² Severity"}, {v:"Rp155.3B", k:"2026 Projection"} ],
      results: "The trend ensemble projects total 2026 claims at about Rp155.3 billion for the year, averaging 238 claims per month and severity around Rp54.5 million per claim. Reasonable range is Rp151 to 172 billion. If the 25.5 percent rise from the case materializes, that adds roughly Rp40 billion on top. The ensemble beats the 6 month moving average baseline (MAPE 10.8 versus 11.5).",
      insights: [
        "Costs are concentrated: the top 10 percent of policies drive 57 percent of total claim nominal.",
        "Severity drivers: length of stay, hospital location, disease type, and whether care is inpatient. Feature engineering raised severity R² from 0.13 to 0.47.",
        "Frequency is dominated by age: customers 70 and above average 1.7 claims per policy, nearly 5 times the rate of customers under 40 (0.35).",
        "Per policy nominal grows from about Rp16 million (under 40) to Rp137 million (70 and above).",
        "Monthly claims are stable, so 2026 should look like the last 12 months absent a shock."
      ],
      challenges: [
        "Only 19 months of data, so annual seasonality cannot be confirmed and the trend model only slightly beats the baseline.",
        "Policies have no termination date, so all are treated as active across the data span (a simplifying assumption).",
        "The severity model is explanatory, not predictive: length of stay and hospital location are only known after a claim happens.",
        "The 25.5 percent rise from the case was not modeled directly; it is used as a stress scenario instead.",
        "Segment patterns are correlational, not causal."
      ],
      future: [
        "Collect more history to verify annual seasonality and enable classical time series models (ARIMA, SARIMA, Prophet).",
        "Add external variables such as medical cost inflation, product coverage changes, and macroeconomic indicators.",
        "Build calibrated severity ranges per segment for pricing precision.",
        "Add scheduled backtesting and model performance monitoring with one agreed date definition."
      ],
      recommendations: [
        "Adjust premium per segment instead of a flat increase, because cost concentrates in elderly customers, inpatient care, and overseas hospitals.",
        "Manage overseas hospital cost through tariff partnerships, pre approval, or co payment. A 10 percent severity reduction on Singapore hospitals equals roughly Rp7.8 billion per year in savings.",
        "Run prevention and early detection programs for customers 60 and above, especially cancer and cardiovascular disease.",
        "Case management for recurring chronic conditions such as dialysis, which are small per claim but frequent and predictable.",
        "Monitor frequency, severity, and total nominal monthly using one agreed date definition."
      ]
    }
  },
  {
    id: "sparc-repeat-priority",
    title: "Motorcycle Customer Repeat Order Priority",
    category: "Machine Learning",
    short: "Classification model that prioritizes which motorcycle customers to follow up first for a next purchase (SPARC 2026), reaching about 1.8 times more repeaters than random outreach in the top decile.",
    tech: ["Python", "Pandas", "Scikit-learn", "LightGBM", "Matplotlib", "Seaborn"],
    tags: ["Classification", "Class Imbalance", "Business Impact", "Prioritization"],
    github: "https://github.com/junicowang/Prediksi-Prioritas-Follow-up-Repeat-Order",
    demo: "",
    metrics: [ {v:"0.613", k:"ROC-AUC"}, {v:"1.8x", k:"Lift Top 10%"} ],
    detail: {
      overview: "Machine learning model to decide which motorcycle customers are most worth contacting first for a next purchase offer. Built for SPARC 2026 (Ciputra University) with Team TrioTunggal. Code and documentation refined for portfolio purposes.",
      problem: "A motorcycle dealership has tens of thousands of customers but a limited sales force, so not everyone can be contacted for a next purchase offer. Repeat purchase is shaped by many factors: customer profile, payment method, installment size, motorcycle type, and number of units bought. This project predicts, from each customer's first transaction, how likely they are to make a repeat purchase within 24 months.",
      dataset: "319,978 motorcycle sales transactions from 2019 to 2025 across seven dealer regions in Kalimantan, with 28 columns covering customer profile, location, payment method, and product. No repeat label is provided; the target was constructed from each customer's purchase history.",
      dataPrep: [
        "Data cleaning: normalized mixed Rupiah and date formats, removed duplicates (including same content with different format), and recomputed age from date of birth because the original age column had many anomalies.",
        "Rupiah scale correction: DP and installment values for 2019 to 2023, and OTR for 2023, were recorded 10 times higher than true. The pattern breaks exactly at year boundaries, so values were corrected.",
        "Target construction: a customer is 'repeat' when they buy again within 24 months, with a minimum 30 day gap and matching date of birth. The 24 month window prevents older customers from looking more loyal just because they were observed longer.",
        "Feature engineering: all features come from the first transaction, including age at purchase, DP and installment ratios versus motorcycle price, units bought, and purchase month.",
        "Time based split to mirror real deployment: train 2019 to 2021, validation 2022, test 2023."
      ],
      eda: [
        "Severe class imbalance: only about 7 percent of customers repeat.",
        "Payment method is a clear signal: credit buyers repeat at 7.4 percent vs cash at 5.4 percent; tenor under 1 year repeats at 8.8 percent.",
        "Multi unit purchase is a strong signal: 2 units same day repeat at 14.3 percent, 3 or more units at 20.8 percent.",
        "Mature age (36 to 45) has the highest repeat rate (7.8 percent); self employed in trade (9.1 percent) and services (8.3 percent) lead.",
        "Bebek and sport bikes repeat at 9.5 percent versus mid class automatic scooters at 5.6 percent."
      ],
      methodology: "Compared Dummy classifier, Logistic Regression, Random Forest, and LightGBM, then tuned LightGBM. Primary metric is PR-AUC (supported by ROC-AUC and top 10 percent lift) because of severe class imbalance; accuracy would be misleading. The business goal is to rank priority, so what matters is how accurate the top of the list is. Split by first purchase year: train 2019 to 2021, validate 2022, test 2023.",
      model: "Tuned LightGBM selected as the final model with ROC-AUC 0.613 and PR-AUC 0.105 on the 2023 test set (47,386 customers, 7.03 percent repeat). Top features: installment to price ratio, age at purchase, and occupation.",
      metrics: [ {v:"0.613", k:"ROC-AUC"}, {v:"0.105", k:"PR-AUC"}, {v:"12.6%", k:"Top 10% repeat"}, {v:"1.8x", k:"Lift Top 10%"} ],
      results: "Contacting the top 10 percent of scored customers reaches 12.6 percent repeat rate versus the 7.03 percent baseline, about 1.8 times lift. Top 20 percent captures 31.6 percent of all repeaters; top 30 percent captures 43 percent. The Tinggi (high) tier alone (8,305 customers) is expected to reach about 79 percent more potential repeaters than random outreach for the same contact budget.",
      insights: [
        "Payment method is the clearest signal: credit buyers repeat more than cash, and shorter tenor repeats more than longer tenor.",
        "Buying multiple units in one day is a strong repeat signal: 2 units at 14.3 percent and 3 or more units at 20.8 percent, versus the 7 percent baseline.",
        "Mature age (36 to 45) combined with self employed occupation is the highest repeating segment.",
        "Bebek and sport bikes repeat more than mid class automatic scooters.",
        "Top model features: installment to price ratio, age at purchase, and occupation."
      ],
      challenges: [
        "Transactional data without a built in target, so a 24 month repeat label had to be engineered.",
        "Severe class imbalance (only 7 percent positive): accuracy is misleading, PR-AUC is the honest metric.",
        "Hidden rupiah scale error that only appears at year boundaries: had to validate and correct per period.",
        "Time based split required (not random): train on earlier years, test on later years to mimic real deployment.",
        "Model scores are not calibrated probabilities, so planning should use the empirical repeat rate per tier measured on the test set."
      ],
      future: [
        "Add post purchase features (service history, installment payment punctuality, dealer interactions) which likely lift performance.",
        "Try other boosters (XGBoost, CatBoost) and probability calibration for cost sensitive thresholds.",
        "A/B test the tier strategy against random outreach to measure real world uplift.",
        "Fix source data entry: standardize Rupiah units and use a single unique ID per person."
      ],
      recommendations: [
        "Start follow up from the Tinggi tier (8,305 customers). For the same contact count, the team is expected to reach about 79 percent more potential repeaters than random.",
        "Schedule follow up near installment maturity, since short tenor buyers repeat most.",
        "Prepare special offers for self employed and multi unit buyers, for example trade in or second unit programs.",
        "Fix source data entry: standardize Rupiah units and use a single unique ID per person."
      ]
    }
  },
  {
    id: "student-risk",
    title: "Student At-Risk Prediction in Online Learning",
    category: "Machine Learning",
    short: "Binary classifier that flags students at risk of failing their studies, built from online activity and assessment patterns. Achieved F1 0.7731 with threshold tuning.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "LightGBM", "Matplotlib", "Seaborn"],
    tags: ["Binary Classification", "Threshold Tuning", "Feature Engineering", "LightGBM"],
    github: "https://github.com/junicowang/Prediksi-Mahasiswa-Berisiko-dalam-Keberhasilan-Studi",
    demo: "",
    metrics: [ {v:"0.7731", k:"F1 Score"}, {v:"0.8163", k:"Recall"} ],
    detail: {
      overview: "A binary classification project to flag students likely to fail completing their studies, based on demographics, online learning activity, and assessment participation. Built from the Data Science Club Olympiads Kaggle competition as a portfolio piece, with an early intervention framing so recall is intentionally favored over precision.",
      problem: "Student success depends on many factors beyond academic ability: educational background, workload, online activity patterns, assignment punctuality, and week over week engagement. Early detection of at risk students lets institutions intervene before dropout happens. This project builds a machine learning model that predicts at risk status, with F1 score as the official evaluation metric.",
      dataset: "Kaggle Data Science Club Olympiads Competition dataset. 26,086 training rows and 6,502 test rows, 63 features covering demographics (age_band, gender, region, highest_education, imd_band), workload (code_module, studied_credits, num_of_prev_attempts), interaction patterns (interaction_volume, active_days, week1 to week4 interactions), and assessment participation (assessment_completion_rate, no_submission_by_cutoff, submission_delay). Target at_risk is 52.7 percent positive and 47.3 percent negative.",
      dataPrep: [
        "Cleaned disguised missing values ('-', '?') in highest_education and imd_band.",
        "Standardized inconsistent region formatting.",
        "Kept the sentinel -1 in submission_delay columns because it signals 'never submitted' rather than missing data.",
        "Added 18 engineered features: sentinel flags, weekly interaction aggregates, efficiency ratios (interactions per day, sites per day), score consistency, a cross feature engagement_score, and behavior flags.",
        "Ensured no train vs test distribution shift (sanity check)."
      ],
      eda: [
        "Target is roughly balanced (52.7 percent at risk, 47.3 percent safe), so accuracy is reasonable but F1 is the official metric.",
        "Strongest correlation with target: no_submission_by_cutoff at +0.438. Students who miss all cutoffs are 94 percent at risk.",
        "Behavior features (interactions, active days, completion rate) correlate higher with risk than assessment scores themselves.",
        "Demographic signals are monotonic: lower education, lower imd_band, and more prior attempts correlate with higher risk. imd_band 0 to 10 percent has about 65 percent risk; 90 to 100 percent has about 40 percent.",
        "Module choice carries real information: 30 point risk spread between modules (M01 about 30 percent vs M03 about 60 percent)."
      ],
      methodology: "Standard pipeline with the principle 'check first, fix only what needs fixing, do not throw away information'. LightGBM with 5 fold StratifiedKFold cross validation. Training objective binary_logloss (smooth to optimize), F1 optimized afterwards via threshold tuning on out of fold predictions (not on test, to avoid leakage). Categorical columns handled natively by LightGBM without one hot encoding.",
      model: "LightGBM with 5 fold StratifiedKFold. Threshold tuned from the default 0.5 to 0.385 to maximize F1 on OOF predictions. The 0.5 threshold is kept as a conservative backup in case real world performance falls below the OOF estimate.",
      metrics: [ {v:"0.7731", k:"F1 @ 0.385"}, {v:"0.7596", k:"F1 @ 0.5"}, {v:"0.7342", k:"Precision"}, {v:"0.8163", k:"Recall"} ],
      results: "F1 lifted from 0.7596 at the default 0.5 threshold to 0.7731 at the tuned 0.385 threshold. Confusion matrix (OOF): 8,269 true safe, 4,064 false risk, 2,526 false safe, 11,227 true risk. Higher recall than precision is a deliberate consequence of threshold tuning, aligning with the early intervention context: over flagging is less costly than missing an at risk student.",
      insights: [
        "no_submission_by_cutoff is the strongest single signal (+0.438 correlation). 94 percent of students who miss all cutoffs are at risk.",
        "Behavior is more predictive than scores: activity features (interactions, active days, completion rate) outperform assessment scores in correlation with risk.",
        "Demographic effects are monotonic and intuitive: higher education, older age, and better socioeconomic status all associate with lower risk.",
        "Module choice carries real information: 30 point risk spread between modules reflects different difficulty or student profile per module.",
        "Correlation does not equal LightGBM feature importance: no_submission_by_cutoff tops correlation but not split count importance, because LightGBM's default favors continuous features (usable with many thresholds) over binary ones."
      ],
      challenges: [
        "Model hits a ceiling around F1 0.77 to 0.78 with standard techniques (single LGB, ensemble, stacking, target encoding). Breaking 0.80 and above likely needs external data, pseudo labeling, or deeper domain feature engineering.",
        "Bimodal features (no_submission_by_cutoff, assessment_completion_rate) sit very close to the target definition. Still valid to use (not future leakage), but they are the main reason a simple setup already reaches a high F1.",
        "The model is predictive, not causal: disability correlating with risk does not mean disability causes failure; the system may be insufficiently inclusive.",
        "OOF based threshold tuning may be slightly optimistic. Keeping 0.5 as a backup is the safety net.",
        "Feature importance interpretation needs multiple methods (split count, gain, SHAP) for robust conclusions, not only LightGBM default."
      ],
      future: [
        "Add external data or pseudo labeling to push past the F1 0.78 ceiling.",
        "Explore ensembling (stacking LightGBM with CatBoost or XGBoost).",
        "Use multiple feature importance methods (split count, gain, SHAP) for more robust interpretability.",
        "Build calibrated probability outputs so educators can adjust intervention thresholds per policy."
      ],
      recommendations: [
        "Use the model as an early warning system for student support services, not as a final judgment.",
        "Prioritize interventions for students flagged by no_submission_by_cutoff, which has the highest single feature signal.",
        "Focus limited counselor time on high risk modules (M03 and similar) and lower socioeconomic bands.",
        "Pair the model with human review for borderline cases where predicted probability sits near the 0.385 threshold."
      ]
    }
  }
];
