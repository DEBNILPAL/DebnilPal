import fs from "node:fs";
import path from "node:path";

export interface PaperStep {
    label: string;
    title: string;
    detail: string;
    formulaOrCode?: string;
}

export interface PaperFlashcard {
    prompt: string;
    answer: string;
}

export interface DeepDiveSection {
    heading: string;
    body: string;
    keyPoint?: string;
}

export interface ExternalResource {
    title: string;
    source: string;
    url: string;
    description: string;
}

export interface CitedPaper {
    slug: string;
    title: string;
    shortTitle: string;
    role: string;
    authors: string;
    venue: string;
    year: string;
    doi: string;
    doiUrl: string;
    summary: string;
    whyItMatters: string;
    teacherIntro: string;
    analogy: string;
    problemBefore: string;
    breakthrough: string;
    deepDiveSections: DeepDiveSection[];
    tags: string[];
    steps: PaperStep[];
    flashcards: PaperFlashcard[];
    visualResources: ExternalResource[];
    lectures: ExternalResource[];
}

const PAPERS_DIR = path.resolve(process.cwd(), "data", "papers");

function loadPapersFromDisk(): CitedPaper[] {
    if (!fs.existsSync(PAPERS_DIR)) {
        return [];
    }
    const files = fs
        .readdirSync(PAPERS_DIR)
        .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
        .sort();

    return files.map((file) => {
        const raw = fs.readFileSync(path.join(PAPERS_DIR, file), "utf-8");
        return JSON.parse(raw) as CitedPaper;
    });
}

export const citedPapers: CitedPaper[] = loadPapersFromDisk();

export function getPaperBySlug(slug: string): CitedPaper | undefined {
    return citedPapers.find((p) => p.slug === slug);
}
