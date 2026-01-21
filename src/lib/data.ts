import ArticleModel, { IArticle } from "@/models/Article";
import { connectDB } from "./mongodb";
import { separateArticlesBySection } from "./articleUtils";


export interface SeparatedArticles {
    editorPicksPrimary?:IArticle;
    editorPicksSecondary:IArticle[];
    trendingArticles:IArticle[];
    sliderArticles:IArticle[];
    gridArticles:IArticle[];
    mostRecentArticles:IArticle[];
    allMostRecentGridArticles:[];
    popularArticles:IArticle[]
}

interface HomePageData {
    articles:SeparatedArticles
}

export async function getHomePageData (): Promise <HomePageData> {
    let allFetChedArticles: IArticle[] = [];
    try {
        await connectDB();
        const articles  = await ArticleModel.find({}).sort({createdAt: -1})
        allFetChedArticles = JSON.parse(JSON.stringify(articles))
    } catch (error) {
        console.error('Error fetching articles for home page', error)
    }

    const separatedArticles = separateArticlesBySection(allFetChedArticles) 

    return {
        articles: separatedArticles
    }
}