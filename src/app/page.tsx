import FeaturedSliderSection from "@/components/sections/home/FeaturedSliderSection";
import HomeContentsSection from "@/components/sections/home/HomeContentsSection";
import { getHomePageData } from "@/lib/data";



export default async function Home() {
  const {articles} = await getHomePageData()

  const {
    editorPicksPrimary,
    editorPicksSecondary,
    trendingArticles,
    sliderArticles, 
    gridArticles,
    mostRecentArticles,
    allMostRecentGridArticles,
    popularArticles
  } = articles

  console.log(articles)
  return (
   <div className="blog-container">
       {
        editorPicksPrimary && editorPicksSecondary.length > 0 && trendingArticles.length > 0 && (
          <HomeContentsSection  
          editorPicksPrimary={editorPicksPrimary}
          editorPicksSecondary={editorPicksSecondary}
          trendingArticles={trendingArticles}
          />
        )
       }
      {
        sliderArticles.length > 0 && <FeaturedSliderSection articles={sliderArticles}/>
      }
   </div>
  );
}


// bFq8pWfEUTCIiIBj
// next-blogs