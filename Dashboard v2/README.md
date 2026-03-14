This dashboard is a comprehensive tool for analyzing LLM prompt data, brand visibility, and competitive landscape. It provides deep insights into how your brand (Rho) is perceived and mentioned across various topics compared to competitors.

## 🚀 Getting Started

### 1. Environment Setup
To enable AI-powered topic categorization and intent analysis, you need to provide an OpenAI API key.
- Create a `.env` file in the root directory.
- Add your key: `OPENAI_API_KEY=your_api_key_here`

### 2. Navigation Overview
- **Home**: High-level overview of visibility scores, prompt volume, and key metrics.
- **Prompt Analysis**: Detailed view of individual prompts, responses, and brand rankings. Use the search and filters to drill down.
- **Topic Analysis**: Analyze performance by category. Includes prompt intent radar charts and brand mention trends.
- **Competition**: Compare Rho against market leaders. Identify "Lagging Prompts" where competitors are outperforming you.

---

## 📊 Data Input Guide (CSV)

The dashboard is designed to be data-driven. Prepare your CSV files using the following structures.

### 1. Prompts Data (`prompts.csv`)
Powers the **Prompt Analysis** and **Topic Details**.

| Column Name | Description |
|-------------|-------------|
| `prompt` | The user's input text. |
| `response` | The LLM's generated response. |
| `brand_mentioned` | TRUE/FALSE. |
| `brand_ranking` | Rank of Rho in the response (1, 2, 3...). |
| `llm` | Model name (e.g., ChatGPT, Gemini). |
| `region` | Country flag or region name. |
| `competitors` | Semicolon-separated list (e.g., Brex;Ramp). |
| `topic` | Category (e.g., Business Credit Cards). |
| `intent` | User intent (Informational, Commercial, etc.). |

### 2. Topics Data (`topics.csv`)
Powers the **Topic Analysis** charts.

| Column Name | Description |
|-------------|-------------|
| `topic_name` | Name of the topic. |
| `prompts_count` | Total prompts in this topic. |
| `volume_percent` | % share of total volume. |
| `trend` | 7 comma-separated values for the line graph. |
| `brand_mentioned_percent` | % of prompts mentioning Rho. |
| `top_competitor` | Leading competitor in this topic. |
| `competitor_mentioned_percent` | % of prompts mentioning the competitor. |

### 3. Competition Data (`competitors.csv`)
Powers the **Competition** page list.

| Column Name | Description |
|-------------|-------------|
| `name` | Competitor name or "Rho". |
| `sov_percent` | Share of Voice percentage. |
| `avg_position` | Average ranking position. |
| `trend_percent` | Growth trend (e.g., +2.4%). |
| `is_brand` | TRUE for Rho, FALSE for others. |

---

## 💡 Analysis Instructions

### Topic Analysis
- **Intent Radar**: This chart shows the distribution of user intent. If you provide an API key, the system can automatically categorize new prompts into these buckets.
- **Drill-down**: Click on any topic in the list to see the specific prompts and responses that make up that category.

### Competition Analysis
- **Lagging Prompts**: Pay close attention to the bottom section. These are prompts where Rho is ranked lower than competitors. Click to expand and see the "Gap Analysis" to understand how to improve your positioning.
- **SOV vs. Position**: A high Share of Voice with a low Average Position indicates you are being mentioned often but not as the primary recommendation.

---

## 🛠 Technical Notes
- **Responsive**: The dashboard is optimized for desktop analysis but remains fully functional on tablets.
- **Real-time**: Charts are interactive. Hover over data points for detailed tooltips.
- **Export**: Use the "Download CSV" buttons to export the current view's data for external reporting.
