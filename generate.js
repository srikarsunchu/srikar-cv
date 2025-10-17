const puppeteer = require("puppeteer");

const pageConfigs = {
  waitUntil: "networkidle2",
};

const options = (fileName) => ({
  format: "a4",
  printBackground: true,
  pageRanges: "1-1",
  path: `public/resumes/${fileName}.pdf`,
});

const generate = async () => {
  const browser = await puppeteer.launch();

  const page = await browser.newPage();

  await page.goto("http://localhost:3004/en?printmode=true", pageConfigs);
  await page.pdf(options("en_resume"));

  await browser.close();
  
  console.log("✅ PDF generated successfully at: public/resumes/en_resume.pdf");
};

generate();
