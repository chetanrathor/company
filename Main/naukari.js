// const fs = require('fs'); // For saving the data as JSON files in Node.js environment

// const myHeaders = new Headers();
// myHeaders.append("accept", "application/json");
// myHeaders.append("accept-language", "en-US,en;q=0.9");
// myHeaders.append("appid", "103");
// myHeaders.append("cache-control", "no-cache");
// myHeaders.append("clientid", "d3skt0p");
// myHeaders.append("content-type", "application/json");
// myHeaders.append("cookie", "test=naukri.com; _t_ds=7f179681728062379-447f17968-07f17968;");
// myHeaders.append("priority", "u=1, i");
// myHeaders.append("referer", "https://www.naukri.com/it-companies-in-india-cat116?src=gnbCompanies_homepage_srch&title=IT%20Companies%20Hiring&pageNo=1");
// myHeaders.append("sec-ch-ua", "\"Chromium\";v=\"128\", \"Not;A=Brand\";v=\"24\", \"Google Chrome\";v=\"128\"");
// myHeaders.append("sec-ch-ua-mobile", "?0");
// myHeaders.append("sec-ch-ua-platform", "\"Linux\"");
// myHeaders.append("sec-fetch-dest", "empty");
// myHeaders.append("sec-fetch-mode", "cors");
// myHeaders.append("sec-fetch-site", "same-origin");
// myHeaders.append("systemid", "js");
// myHeaders.append("user-agent", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36");

// const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// // Initialize an empty array to store groupDetails data
// let allGroupDetails = [];

// const fetchData = async (pageNo) => {
//   const requestOptions = {
//     method: "GET",
//     headers: myHeaders,
//     redirect: "follow"
//   };

//   try {
//     const response = await fetch(`https://www.naukri.com/companyapi/v1/search?seoKey=/it-companies-in-india-cat116&category_id=116&urltype=search_by_category_id&sid=17287556099439380_1&pageNo=${pageNo}&qcount=48&searchType=companySearch`, requestOptions);
//     const result = await response.json(); // Parse JSON response

//     // Extract groupDetails and append to allGroupDetails array
//     if (result.groupDetails && Array.isArray(result.groupDetails)) {
//       allGroupDetails.push(...result.groupDetails); // Merge the data into allGroupDetails
//     }

//     console.log(`Fetched and processed page ${pageNo}`);
//   } catch (error) {
//     console.error(`Error fetching page ${pageNo}:`, error);
//   }
// };

// const fetchAllPages = async () => {
//   for (let pageNo = 1; pageNo <= 60; pageNo++) { // Loop up to 60 pages
//     await fetchData(pageNo);  // Fetch data for each page sequentially
//     await delay(2000);        // Wait for 2000 milliseconds (2 seconds) before the next request
//   }

//   // After fetching all pages, save the groupDetails data to a single JSON file
//   fs.writeFileSync('data.json', JSON.stringify(allGroupDetails, null, 2)); // Save with indentation for readability
//   console.log(`All groupDetails data saved in data.json`);
// };

// fetchAllPages();

const data = require('./data.json')

console.log('data.length :>> ', data.length);