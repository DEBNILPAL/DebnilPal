import fs from "node:fs";
import path from "node:path";

export interface GuideLevel {
    level: "Basic" | "Intermediate" | "Advanced";
    goal: string;
    whyThisMatters?: string;
    topics: string[];
    milestone: string;
    studyTip?: string;
}

export interface BoosterPaperRef {
    title: string;
    slug: string; // Always routes to /papers/<slug> first!
}

export interface GuideResource {
    title: string;
    source: string;
    url: string;
    description: string;
}

export interface GuideBook {
    title: string;
    author: string;
    whyRead: string;
    pdfUrl?: string;
    officialUrl?: string;
    amazonUrl?: string;
    flipkartUrl?: string;
}

export interface GuideBooster {
    papers: BoosterPaperRef[];
    projects: string[];
    companyQuestions: string[];
    practiceModules: string[];
    lectures?: GuideResource[];
    visualResources?: GuideResource[];
    books?: GuideBook[];
}

export interface RoleAnalysis {
    whatTheyDo: string;
    whyItMattersNow: string;
    bestFor: string;
    coreMindset: string;
    prerequisites: string[];
}

export interface StudyTrack {
    slug: string;
    role: string;
    category: "Core Engineering" | "AI & Data" | "Security & Infra" | "Hardware & Emerging";
    summary: string;
    estimatedDuration: string;
    roleAnalysis?: RoleAnalysis;
    levels: GuideLevel[];
    booster: GuideBooster;
}

const GUIDES_DIR = path.resolve(process.cwd(), "data", "study-guide");

function loadStudyTracksFromDisk(): StudyTrack[] {
    if (!fs.existsSync(GUIDES_DIR)) {
        return [];
    }
    const files = fs
        .readdirSync(GUIDES_DIR)
        .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
        .sort();

    return files.map((file) => {
        const raw = fs.readFileSync(path.join(GUIDES_DIR, file), "utf-8");
        return JSON.parse(raw) as StudyTrack;
    });
}

export const studyTracks: StudyTrack[] = loadStudyTracksFromDisk();

export function getStudyTrackBySlug(slug: string): StudyTrack | undefined {
    return studyTracks.find((t) => t.slug === slug);
}
