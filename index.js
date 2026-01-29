import axios from 'axios'
import { JSDOM }from 'jsdom'
import { Readability } from '@mozilla/readability'


async function scrapeArticle(url){
     try{
     //STEP 1:  fetch raw HTML by Axios
     const response = await axios.get(url,{
          headers:{ //by this TOI Thinks we are REAL CHROME BROWSER
               'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
          }
     });
     // STEP 2: Load into JSDOM
     const dom = new JSDOM(response.data, {url});

     // STEP 3: Applying Mozilla Readability to clean up things
     const reader = new Readability(dom.window.document);
     
     const article = reader.parse();
     if(!article){
          throw new Error("Failed to Extract Article Content");
     }

     return{
          title: article.title,
          cleanText: article.textContent.trim().replace(/\s+/g, ' ')
     }


     }catch(error){
          console.log("Error Scraping Data",error.message);
          return{error:"Scraping Failed"};
     }
}

const targetUrl = "https://timesofindia.indiatimes.com/india/beating-retreat-2026-pm-modi-attends-event-marking-end-of-republic-day-celebrations-hails-indias-rich-military-heritage/articleshow/127775812.cms"

scrapeArticle(targetUrl).then(data=>console.log(data));

const target2 = "http://indiatoday.in/india/story/india-eu-trade-deal-fta-pm-modi-message-different-european-languages-2859181-2026-01-28";

scrapeArticle(target2).then(data=>console.log(data))
/*
import puppeteer from 'puppeteer'

(async()=>{
     const browser = await puppeteer.launch();

     const page = await browser.newPage();

     await page.goto('https://timesofindia.indiatimes.com/india/beating-retreat-2026-pm-modi-attends-event-marking-end-of-republic-day-celebrations-hails-indias-rich-military-heritage/articleshow/127775812.cms')


     console.log(await page.content())
     const data = await page.evaluate(()=>{
          const dataElements = document.querySelectorAll('._s30J clearfix  ');
          const dataArray = [];

     })

})()

*/