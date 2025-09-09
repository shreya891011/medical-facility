import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-camp-reports.ts';
import '@/ai/flows/predict-bed-capacity-needs.ts';