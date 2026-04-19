// EDIT THIS FILE TO CUSTOMIZE YOUR COURSE

const COURSE_DATA = {
  courseTitle: "Probability and Statistics",
  instructor: "Dr. VK Raki",
  university: "Your University Name",
  passingScore: 70, // Percentage needed to pass each quiz
  
  modules: [
    {
      id: 1,
      title: "Descriptive Statistics",
      description: "Measures of central tendency, dispersion, and data visualization",
      materials: [
        {
          type: "pdf",
          title: "Lecture Notes - Descriptive Stats",
          url: "#"
        },
        {
          type: "video",
          title: "Mean, Median, and Mode",
          embedId: "kn83BA7cRNM"
        }
      ],
      quizTime: 15,
      questionsPerAttempt: 10,
      maxAttempts: 3
    },
    {
      id: 2,
      title: "Introduction to Probability",
      description: "Fundamental concepts of probability theory, sample spaces, and events",
      materials: [
        { 
          type: "pdf", 
          title: "Lecture Notes - Probability Basics", 
          url: "#"
        },
        { 
          type: "video", 
          title: "Introduction to Sample Spaces", 
          embedId: "3Z9sTBPcVNA"
        }
      ],
      quizTime: 20,
      questionsPerAttempt: 10,
      maxAttempts: 3
    },
    {
      id: 3,
      title: "Random Variables",
      description: "Discrete and continuous random variables, probability distributions",
      materials: [
        { 
          type: "pdf", 
          title: "Random Variables Guide", 
          url: "#" 
        },
        { 
          type: "video", 
          title: "Discrete vs Continuous Random Variables", 
          embedId: "3v9w79NhsfI"
        }
      ],
      quizTime: 25,
      questionsPerAttempt: 10,
      maxAttempts: 3
    },
    {
      id: 4,
      title: "Probability Distributions",
      description: "Normal, binomial, Poisson distributions and their applications",
      materials: [
        { 
          type: "pdf", 
          title: "Distribution Tables and Properties", 
          url: "#" 
        },
        { 
          type: "video", 
          title: "The Normal Distribution", 
          embedId: "rzFX5NWojp0"
        }
      ],
      quizTime: 25,
      questionsPerAttempt: 10,
      maxAttempts: 3
    },
    {
      id: 5,
      title: "Sampling Distributions & CLT",
      description: "The Central Limit Theorem and sampling distribution of the mean",
      materials: [
        {
          type: "pdf",
          title: "CLT and Sampling",
          url: "#"
        },
        {
          type: "video",
          title: "Central Limit Theorem Explained",
          embedId: "YAlJCEDH2uY"
        }
      ],
      quizTime: 20,
      questionsPerAttempt: 10,
      maxAttempts: 3
    },
    {
      id: 6,
      title: "Statistical Inference",
      description: "Hypothesis testing, confidence intervals, and statistical significance",
      materials: [
        { 
          type: "pdf", 
          title: "Inference Methods", 
          url: "#" 
        },
        { 
          type: "video", 
          title: "Hypothesis Testing Explained", 
          embedId: "0oc49DyA3hU"
        }
      ],
      quizTime: 30,
      questionsPerAttempt: 10,
      maxAttempts: 3
    },
    {
      id: 7,
      title: "Correlation & Regression",
      description: "Linear correlation, simple linear regression, and least squares",
      materials: [
        {
          type: "pdf",
          title: "Regression Analysis",
          url: "#"
        },
        {
          type: "video",
          title: "Linear Regression Intro",
          embedId: "ZkjP5RJLQF4"
        }
      ],
      quizTime: 25,
      questionsPerAttempt: 10,
      maxAttempts: 3
    },
    {
      id: 8,
      title: "Advanced Inference",
      description: "ANOVA, Chi-square tests, and non-parametric methods",
      materials: [
        {
          type: "pdf",
          title: "Advanced Statistical Tests",
          url: "#"
        },
        {
          type: "video",
          title: "ANOVA Explained",
          embedId: "ITf468S6X-8"
        }
      ],
      quizTime: 30,
      questionsPerAttempt: 10,
      maxAttempts: 3
    }
  ]
};

const QUESTION_BANK = [
  // MODULE 1: Descriptive Statistics
  {
    moduleId: 1,
    id: "m1q1",
    question: "Which measure of central tendency is most affected by outliers?",
    options: ["Mean", "Median", "Mode", "Range"],
    correct: 0,
    explanation: "The mean uses every value in the dataset, so extremely high or low values (outliers) pull the mean toward them."
  },
  {
    moduleId: 1,
    id: "m1q2",
    question: "What is the median of the dataset: 3, 5, 7, 8, 12?",
    options: ["5", "7", "8", "7.5"],
    correct: 1,
    explanation: "In a sorted list of 5 numbers, the middle value (3rd) is the median. Here, it is 7."
  },
  {
    moduleId: 1,
    id: "m1q3",
    question: "Standard deviation is the square root of:",
    options: ["Mean", "Range", "Variance", "Coefficient of variation"],
    correct: 2,
    explanation: "Variance measures the average squared deviation; its square root is the standard deviation."
  },
  {
    moduleId: 1,
    id: "m1q4",
    question: "If a distribution is skewed to the right, which is typically true?",
    options: ["Mean < Median", "Mean > Median", "Mean = Median", "Mode > Mean"],
    correct: 1,
    explanation: "In a right-skewed distribution, the long tail on the right pulls the mean to be higher than the median."
  },
  {
    moduleId: 1,
    id: "m1q5",
    question: "The interquartile range (IQR) describes the spread of the middle ___ of the data.",
    options: ["25%", "50%", "75%", "95%"],
    correct: 1,
    explanation: "IQR is Q3 - Q1, which covers the middle 50% of observations."
  },
  {
    moduleId: 1,
    id: "m1q6",
    question: "What is the mode of the dataset: 2, 3, 3, 4, 4, 4, 5?",
    options: ["3", "4", "5", "4.5"],
    correct: 1,
    explanation: "The mode is the most frequent value. 4 appears three times, more than any other value."
  },
  {
    moduleId: 1,
    id: "m1q7",
    question: "Which graph is best for showing the relationship between two continuous variables?",
    options: ["Bar chart", "Histogram", "Scatter plot", "Pie chart"],
    correct: 2,
    explanation: "A scatter plot displays individual data points on a 2D plane to show correlations."
  },
  {
    moduleId: 1,
    id: "m1q8",
    question: "The sum of deviations of all data points from their mean is always:",
    options: ["0", "1", "The variance", "The standard deviation"],
    correct: 0,
    explanation: "Positive and negative deviations from the mean cancel each other out exactly."
  },
  {
    moduleId: 1,
    id: "m1q9",
    question: "Which of these is NOT a measure of dispersion?",
    options: ["Variance", "Range", "Standard Deviation", "Median"],
    correct: 3,
    explanation: "Median is a measure of central tendency, not dispersion (spread)."
  },
  {
    moduleId: 1,
    id: "m1q10",
    question: "A z-score of +2.0 means the observation is:",
    options: ["2 units above the mean", "2 standard deviations above the mean", "2% above the mean", "Twice the mean"],
    correct: 1,
    explanation: "The z-score measures how many standard deviations an observation is from the mean."
  },

  // MODULE 2: Introduction to Probability
  {
    moduleId: 2,
    id: "m2q1",
    question: "What is the probability of rolling a 4 on a fair six-sided die?",
    options: ["1/6", "1/4", "1/2", "2/3"],
    correct: 0,
    explanation: "There is one favorable outcome (4) out of six possible outcomes."
  },
  {
    moduleId: 2,
    id: "m2q2",
    question: "If P(A) = 0.4 and P(B) = 0.5, and A and B are independent, what is P(A and B)?",
    options: ["0.9", "0.1", "0.2", "0.25"],
    correct: 2,
    explanation: "For independent events, P(A ∩ B) = P(A) * P(B) = 0.4 * 0.5 = 0.2."
  },
  {
    moduleId: 2,
    id: "m2q3",
    question: "If two events are mutually exclusive, P(A or B) is:",
    options: ["P(A) + P(B)", "P(A) * P(B)", "P(A) + P(B) - P(A and B)", "0"],
    correct: 0,
    explanation: "For mutually exclusive events, P(A ∩ B) = 0, so the addition rule simplifies to P(A) + P(B)."
  },
  {
    moduleId: 2,
    id: "m2q4",
    question: "The probability of an event that is certain to occur is:",
    options: ["0", "0.5", "1", "Infinite"],
    correct: 2,
    explanation: "Probability ranges from 0 (impossible) to 1 (certain)."
  },
  {
    moduleId: 2,
    id: "m2q5",
    question: "P(A|B) represents the probability of:",
    options: ["A and B", "A or B", "A given B has occurred", "B given A has occurred"],
    correct: 2,
    explanation: "This is the notation for conditional probability."
  },
  {
    moduleId: 2,
    id: "m2q6",
    question: "If P(A) = 0.7, what is P(not A)?",
    options: ["0.3", "0.7", "0", "1"],
    correct: 0,
    explanation: "The probability of the complement is 1 - P(A) = 1 - 0.7 = 0.3."
  },
  {
    moduleId: 2,
    id: "m2q7",
    question: "A sample space is:",
    options: ["The set of all possible outcomes", "A subset of the population", "The probability of an event", "The range of the data"],
    correct: 0,
    explanation: "By definition, the sample space contains every possible outcome of a random experiment."
  },
  {
    moduleId: 2,
    id: "m2q8",
    question: "Bayes' Theorem is used to find:",
    options: ["Joint probability", "Marginal probability", "Posterior probability", "Mean of a distribution"],
    correct: 2,
    explanation: "Bayes' Theorem updates the probability of a hypothesis (posterior) based on new evidence."
  },
  {
    moduleId: 2,
    id: "m2q9",
    question: "If P(A) = 0.5, P(B) = 0.5, and P(A and B) = 0.2, are A and B independent?",
    options: ["Yes", "No", "Cannot be determined", "Only if mutually exclusive"],
    correct: 1,
    explanation: "P(A)*P(B) = 0.25. Since this does not equal P(A and B) = 0.2, they are not independent."
  },
  {
    moduleId: 2,
    id: "m2q10",
    question: "The Law of Large Numbers states that as the number of trials increases, the empirical probability:",
    options: ["Increases", "Decreases", "Approaches the theoretical probability", "Becomes 1"],
    correct: 2,
    explanation: "With more trials, the observed frequency tends to settle around the true probability."
  },

  // MODULE 3: Random Variables
  {
    moduleId: 3,
    id: "m3q1",
    question: "A random variable that can take on any value in an interval is:",
    options: ["Discrete", "Continuous", "Categorical", "Nominal"],
    correct: 1,
    explanation: "Continuous random variables can take infinitely many values within a range."
  },
  {
    moduleId: 3,
    id: "m3q2",
    question: "The expected value of a random variable is also its:",
    options: ["Variance", "Standard deviation", "Mean", "Median"],
    correct: 2,
    explanation: "E(X) is the long-run average or mean of the random variable."
  },
  {
    moduleId: 3,
    id: "m3q3",
    question: "If X is a random variable and c is a constant, E(cX) equals:",
    options: ["E(X)", "c + E(X)", "c * E(X)", "c^2 * E(X)"],
    correct: 2,
    explanation: "Expectation is a linear operator: E(cX) = cE(X)."
  },
  {
    moduleId: 3,
    id: "m3q4",
    question: "The variance of a constant is:",
    options: ["1", "The constant itself", "0", "Undefined"],
    correct: 2,
    explanation: "A constant does not vary, so its variance is 0."
  },
  {
    moduleId: 3,
    id: "m3q5",
    question: "For a discrete random variable, the sum of all P(X=x) must be:",
    options: ["0", "0.5", "1", "Infinity"],
    correct: 2,
    explanation: "The total probability of all possible values must equal 1."
  },
  {
    moduleId: 3,
    id: "m3q6",
    question: "Var(X) can be calculated as:",
    options: ["E(X^2) - [E(X)]^2", "E(X) - E(X^2)", "[E(X)]^2 - E(X^2)", "E(X^2) + [E(X)]^2"],
    correct: 0,
    explanation: "This is the computational formula for variance."
  },
  {
    moduleId: 3,
    id: "m3q7",
    question: "The Cumulative Distribution Function (CDF) F(x) gives:",
    options: ["P(X = x)", "P(X > x)", "P(X <= x)", "The density at x"],
    correct: 2,
    explanation: "The CDF calculates the probability that X is less than or equal to a value x."
  },
  {
    moduleId: 3,
    id: "m3q8",
    question: "If X and Y are independent, Var(X + Y) equals:",
    options: ["Var(X) + Var(Y)", "Var(X) - Var(Y)", "Var(X) + Var(Y) + 2Cov(X,Y)", "Var(X) * Var(Y)"],
    correct: 0,
    explanation: "For independent variables, the variance of the sum is the sum of the variances."
  },
  {
    moduleId: 3,
    id: "m3q9",
    question: "Probability Density Function (PDF) is used for ___ random variables.",
    options: ["Discrete", "Continuous", "Both", "Neither"],
    correct: 1,
    explanation: "Continuous variables use PDFs, while discrete variables use PMFs (Probability Mass Functions)."
  },
  {
    moduleId: 3,
    id: "m3q10",
    question: "The area under the entire curve of a PDF is always:",
    options: ["0", "1", "0.5", "The mean"],
    correct: 1,
    explanation: "The total area under a PDF represents the total probability, which is 1."
  },

  // MODULE 4: Probability Distributions
  {
    moduleId: 4,
    id: "m4q1",
    question: "Which distribution is used for a fixed number of independent 'success/failure' trials?",
    options: ["Poisson", "Normal", "Binomial", "Exponential"],
    correct: 2,
    explanation: "Binomial distribution models 'n' independent Bernoulli trials."
  },
  {
    moduleId: 4,
    id: "m4q2",
    question: "The mean of a Binomial distribution with parameters n and p is:",
    options: ["np", "npq", "p/n", "n/p"],
    correct: 0,
    explanation: "E(X) = np for a Binomial distribution."
  },
  {
    moduleId: 4,
    id: "m4q3",
    question: "Which distribution models the number of events in a fixed interval of time?",
    options: ["Binomial", "Poisson", "Normal", "Uniform"],
    correct: 1,
    explanation: "The Poisson distribution is ideal for modeling the frequency of rare events over time/space."
  },
  {
    moduleId: 4,
    id: "m4q4",
    question: "In a Standard Normal Distribution, the mean and standard deviation are:",
    options: ["0 and 1", "1 and 0", "μ and σ", "0 and 0"],
    correct: 0,
    explanation: "By definition, Z ~ N(0, 1)."
  },
  {
    moduleId: 4,
    id: "m4q5",
    question: "The 'Bell Curve' refers to which distribution?",
    options: ["Poisson", "Binomial", "Normal", "Exponential"],
    correct: 2,
    explanation: "The Normal (Gaussian) distribution has a characteristic symmetric bell shape."
  },
  {
    moduleId: 4,
    id: "m4q6",
    question: "According to the 68-95-99.7 rule, what % of data is within 2 standard deviations of the mean in a normal distribution?",
    options: ["68%", "90%", "95%", "99.7%"],
    correct: 2,
    explanation: "Approximately 95% of observations fall within ±2 standard deviations."
  },
  {
    moduleId: 4,
    id: "m4q7",
    question: "If X follows a Poisson distribution with mean λ=4, what is its variance?",
    options: ["2", "4", "16", "8"],
    correct: 1,
    explanation: "For a Poisson distribution, the mean and variance are both equal to λ."
  },
  {
    moduleId: 4,
    id: "m4q8",
    question: "Which distribution is often used to model the time between arrivals?",
    options: ["Binomial", "Poisson", "Exponential", "Normal"],
    correct: 2,
    explanation: "The Exponential distribution models waiting times or intervals between events in a Poisson process."
  },
  {
    moduleId: 4,
    id: "m4q9",
    question: "A Bernoulli trial has how many possible outcomes?",
    options: ["1", "2", "6", "Infinite"],
    correct: 1,
    explanation: "A Bernoulli trial has exactly two outcomes: success or failure."
  },
  {
    moduleId: 4,
    id: "m4q10",
    question: "As 'n' becomes large and 'p' is not too close to 0 or 1, the Binomial distribution can be approximated by the:",
    options: ["Poisson", "Normal", "Uniform", "T-distribution"],
    correct: 1,
    explanation: "This is based on the De Moivre–Laplace theorem, a special case of the CLT."
  },

  // MODULE 5: Sampling Distributions & CLT
  {
    moduleId: 5,
    id: "m5q1",
    question: "The Central Limit Theorem (CLT) states that the sampling distribution of the mean becomes ___ as n increases.",
    options: ["Skewed", "Uniform", "Normal", "Poisson"],
    correct: 2,
    explanation: "Regardless of the population shape, the distribution of sample means tends toward normality as n grows."
  },
  {
    moduleId: 5,
    id: "m5q2",
    question: "The standard deviation of a sampling distribution is called the:",
    options: ["Standard error", "Variance", "Bias", "Margin of error"],
    correct: 0,
    explanation: "Standard error measures the precision of the sample statistic as an estimate of the population parameter."
  },
  {
    moduleId: 5,
    id: "m5q3",
    question: "As the sample size 'n' increases, the standard error:",
    options: ["Increases", "Decreases", "Stays the same", "Doubles"],
    correct: 1,
    explanation: "SE = σ / √n. As n increases, the denominator grows, so the standard error decreases."
  },
  {
    moduleId: 5,
    id: "m5q4",
    question: "For the CLT to apply to non-normal populations, a common rule of thumb is n ≥ ___.",
    options: ["5", "10", "30", "100"],
    correct: 2,
    explanation: "A sample size of 30 is generally considered sufficient for the sampling distribution of the mean to be approximately normal."
  },
  {
    moduleId: 5,
    id: "m5q5",
    question: "The mean of the sampling distribution of the mean is equal to:",
    options: ["The population mean", "The sample mean", "The population variance", "0"],
    correct: 0,
    explanation: "The sample mean is an unbiased estimator of the population mean."
  },
  {
    moduleId: 5,
    id: "m5q6",
    question: "A sampling distribution is a distribution of:",
    options: ["All individuals in a sample", "All possible values of a statistic from samples of a certain size", "The entire population", "The residuals"],
    correct: 1,
    explanation: "It represents the probability distribution of a statistic (like the mean) obtained through repeated sampling."
  },
  {
    moduleId: 5,
    id: "m5q7",
    question: "If we increase the sample size by a factor of 4, the standard error is:",
    options: ["Multiplied by 4", "Divided by 4", "Divided by 2", "Unchanged"],
    correct: 2,
    explanation: "Since SE = σ / √n, √4 = 2, so the SE is divided by 2."
  },
  {
    moduleId: 5,
    id: "m5q8",
    question: "Which of the following is a statistic?",
    options: ["Population Mean (μ)", "Population Variance (σ²)", "Sample Mean (x̄)", "Population Proportion (p)"],
    correct: 2,
    explanation: "Statistics are calculated from samples; parameters describe populations."
  },
  {
    moduleId: 5,
    id: "m5q9",
    question: "The CLT allows us to use normal distribution techniques even if the population is:",
    options: ["Highly skewed", "Bi-modal", "Non-normal", "All of the above"],
    correct: 3,
    explanation: "The power of the CLT is its applicability to almost any population distribution given a large enough sample."
  },
  {
    moduleId: 5,
    id: "m5q10",
    question: "The Sampling Distribution of the Proportion also becomes normal if:",
    options: ["n is small", "np and n(1-p) are both ≥ 10", "p = 0.5", "The population is normal"],
    correct: 1,
    explanation: "The normal approximation to the binomial (and thus the sample proportion) requires enough 'successes' and 'failures'."
  },

  // MODULE 6: Statistical Inference
  {
    moduleId: 6,
    id: "m6q1",
    question: "A Type I error occurs when we:",
    options: ["Fail to reject a false null hypothesis", "Reject a true null hypothesis", "Reject the alternative hypothesis", "Accept the null hypothesis"],
    correct: 1,
    explanation: "Type I error is a 'false positive' – claiming an effect exists when it doesn't."
  },
  {
    moduleId: 6,
    id: "m6q2",
    question: "The p-value is the probability of seeing results as extreme as ours assuming:",
    options: ["The null hypothesis is true", "The alternative hypothesis is true", "The null hypothesis is false", "The sample is biased"],
    correct: 0,
    explanation: "P-value measures the compatibility of data with the null hypothesis."
  },
  {
    moduleId: 6,
    id: "m6q3",
    question: "If p-value < alpha, we:",
    options: ["Reject the null hypothesis", "Fail to reject the null hypothesis", "Reject the alternative hypothesis", "Need a larger sample"],
    correct: 0,
    explanation: "A small p-value suggests the data is unlikely under H0, leading us to reject it."
  },
  {
    moduleId: 6,
    id: "m6q4",
    question: "A 95% confidence interval that does not contain the null value 0 indicates:",
    options: ["Statistical significance at alpha=0.05", "No statistical significance", "A Type II error", "The null is true"],
    correct: 0,
    explanation: "If 0 is not in the interval, we are 95% confident the true value is different from 0."
  },
  {
    moduleId: 6,
    id: "m6q5",
    question: "What happens to the width of a confidence interval if we increase the confidence level (e.g., 95% to 99%)?",
    options: ["It narrows", "It widens", "It stays the same", "It becomes 0"],
    correct: 1,
    explanation: "To be more confident, we need a wider range of values."
  },
  {
    moduleId: 6,
    id: "m6q6",
    question: "The power of a test is the probability of:",
    options: ["Rejecting a true H0", "Rejecting a false H0", "Failing to reject a false H0", "Type I error"],
    correct: 1,
    explanation: "Power (1 - beta) is the ability of a test to detect an effect that actually exists."
  },
  {
    moduleId: 6,
    id: "m6q7",
    question: "Which test is appropriate for comparing the means of two independent groups?",
    options: ["Paired t-test", "Two-sample t-test", "One-sample z-test", "Chi-square"],
    correct: 1,
    explanation: "The independent two-sample t-test compares means between two distinct groups."
  },
  {
    moduleId: 6,
    id: "m6q8",
    question: "When should we use a t-distribution instead of a z-distribution for inference about a mean?",
    options: ["When n is large", "When population standard deviation (σ) is unknown", "When the population is normal", "Always"],
    correct: 1,
    explanation: "We use the t-distribution when we must estimate σ using the sample standard deviation 's'."
  },
  {
    moduleId: 6,
    id: "m6q9",
    question: "A 'null hypothesis' usually claims:",
    options: ["There is a large effect", "There is no effect or no difference", "The research is correct", "The sample is large"],
    correct: 1,
    explanation: "H0 represents the status quo or the 'no change' scenario."
  },
  {
    moduleId: 6,
    id: "m6q10",
    question: "Increasing the sample size 'n' generally ___ the power of a test.",
    options: ["Increases", "Decreases", "Does not affect", "Reduces"],
    correct: 0,
    explanation: "Larger samples reduce standard error, making it easier to detect significant differences."
  },

  // MODULE 7: Correlation & Regression
  {
    moduleId: 7,
    id: "m7q1",
    question: "The correlation coefficient 'r' ranges from:",
    options: ["0 to 1", "-1 to 1", "0 to 100", "-infinity to infinity"],
    correct: 1,
    explanation: "Correlation ranges from -1 (perfect negative) to +1 (perfect positive)."
  },
  {
    moduleId: 7,
    id: "m7q2",
    question: "If r = -0.9, the relationship between variables is:",
    options: ["Weak and positive", "Strong and positive", "Strong and negative", "Weak and negative"],
    correct: 2,
    explanation: "Values close to -1 indicate a strong inverse relationship."
  },
  {
    moduleId: 7,
    id: "m7q3",
    question: "In the regression equation y = a + bx, 'b' represents the:",
    options: ["Intercept", "Slope", "Correlation", "Residual"],
    correct: 1,
    explanation: "The slope 'b' indicates the change in y for a one-unit increase in x."
  },
  {
    moduleId: 7,
    id: "m7q4",
    question: "The 'coefficient of determination' is denoted by:",
    options: ["r", "r²", "beta", "sigma"],
    correct: 1,
    explanation: "r² represents the proportion of variance in the dependent variable explained by the model."
  },
  {
    moduleId: 7,
    id: "m7q5",
    question: "Regression analysis 'least squares' method minimizes the sum of squared ___.",
    options: ["Means", "Slopes", "Residuals (errors)", "Variances"],
    correct: 2,
    explanation: "Least squares finds the line that minimizes the total squared distance between data points and the line."
  },
  {
    moduleId: 7,
    id: "m7q6",
    question: "A correlation of 0 implies:",
    options: ["A strong linear relationship", "No relationship at all", "No linear relationship", "Data is constant"],
    correct: 2,
    explanation: "r=0 means no linear relationship, but there could still be a non-linear relationship."
  },
  {
    moduleId: 7,
    id: "m7q7",
    question: "Extrapolation in regression is:",
    options: ["Predicting within the range of data", "Predicting outside the range of data", "Calculating the slope", "Removing outliers"],
    correct: 1,
    explanation: "Extrapolation is risky because the linear relationship might not hold outside the observed data range."
  },
  {
    moduleId: 7,
    id: "m7q8",
    question: "If r = 0.5, then r² is:",
    options: ["0.5", "0.25", "0.75", "1.0"],
    correct: 1,
    explanation: "0.5 squared is 0.25."
  },
  {
    moduleId: 7,
    id: "m7q9",
    question: "The residual is calculated as:",
    options: ["Observed y - Predicted y", "Predicted y - Observed y", "Mean y - Observed y", "Observed x - Mean x"],
    correct: 0,
    explanation: "Residual = Actual - Predicted."
  },
  {
    moduleId: 7,
    id: "m7q10",
    question: "Correlation does not imply:",
    options: ["Relationship", "Causation", "Association", "Linearity"],
    correct: 1,
    explanation: "A high correlation between two variables does not mean one causes the other (hidden lurking variables)."
  },

  // MODULE 8: Advanced Inference
  {
    moduleId: 8,
    id: "m8q1",
    question: "ANOVA is used to compare means across how many groups?",
    options: ["Exactly 2", "3 or more", "Only 1", "Infinite"],
    correct: 1,
    explanation: "Analysis of Variance (ANOVA) extends the t-test to compare multiple group means simultaneously."
  },
  {
    moduleId: 8,
    id: "m8q2",
    question: "The null hypothesis for a one-way ANOVA is that:",
    options: ["All group means are equal", "At least one mean is different", "The variances are unequal", "The data is skewed"],
    correct: 0,
    explanation: "H0: μ1 = μ2 = μ3 = ... = μk."
  },
  {
    moduleId: 8,
    id: "m8q3",
    question: "Which test is used to check the association between two categorical variables?",
    options: ["T-test", "ANOVA", "Chi-square Test of Independence", "Linear Regression"],
    correct: 2,
    explanation: "Chi-square tests analyze frequencies of categorical data."
  },
  {
    moduleId: 8,
    id: "m8q4",
    question: "The test statistic for ANOVA is the:",
    options: ["t-score", "z-score", "F-ratio", "Chi-square"],
    correct: 2,
    explanation: "ANOVA uses the F-distribution (variance between groups / variance within groups)."
  },
  {
    moduleId: 8,
    id: "m8q5",
    question: "A Chi-square 'Goodness of Fit' test compares observed frequencies to ___ frequencies.",
    options: ["Mean", "Expected", "Historical", "Maximum"],
    correct: 1,
    explanation: "It checks if the observed distribution matches a theoretical/expected distribution."
  },
  {
    moduleId: 8,
    id: "m8q6",
    question: "If an ANOVA test is significant, what is the next step to find which groups differ?",
    options: ["Type I error analysis", "Post-hoc tests (e.g., Tukey's)", "A new ANOVA", "Ignore the result"],
    correct: 1,
    explanation: "ANOVA tells you a difference exists; post-hoc tests identify where those differences are."
  },
  {
    moduleId: 8,
    id: "m8q7",
    question: "Non-parametric tests are used when:",
    options: ["Sample size is very large", "Assumptions like normality are violated", "The mean is zero", "Data is continuous"],
    correct: 1,
    explanation: "Non-parametric tests (like Mann-Whitney U) don't rely on specific distribution assumptions."
  },
  {
    moduleId: 8,
    id: "m8q8",
    question: "The degrees of freedom for a Chi-square test of independence with r rows and c columns is:",
    options: ["r * c", "(r-1)(c-1)", "n - 1", "r + c"],
    correct: 1,
    explanation: "df = (Rows - 1) * (Columns - 1)."
  },
  {
    moduleId: 8,
    id: "m8q9",
    question: "Levene's test is used to check the assumption of:",
    options: ["Normality", "Independence", "Homogeneity of Variance (Equal Variances)", "Linearity"],
    correct: 2,
    explanation: "ANOVA and t-tests often assume groups have similar variances (homoscedasticity)."
  },
  {
    moduleId: 8,
    id: "m8q10",
    question: "A 'two-way' ANOVA involves:",
    options: ["Two dependent variables", "Two independent factors (variables)", "Two group means", "Two tails"],
    correct: 1,
    explanation: "Two-way ANOVA examines the effect of two separate independent variables on one dependent variable."
  }
];
