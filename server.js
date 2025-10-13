const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const connectDB = require('./db'); // MongoDB connection
const Contact = require('./models/Contact'); // Import Contact model

const app = express();
app.use(cors());
app.use(express.json()); // To parse JSON request bodies

// Connect to MongoDB Atlas
connectDB();

// Serve assets folder statically
app.use('/assets', express.static(path.resolve(__dirname, 'public/assets')));

const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL || "https://diginoribackend.onrender.com";

// Section 1 cards endpoint
app.get('/api/section1-cards', (req, res) => {
  const results = [];
  fs.createReadStream(path.resolve(__dirname, 'csv files/section1.csv'))
    .pipe(csv())
    .on('data', data => {
      data.imageUrl = `${BACKEND_BASE_URL}/assets/section1/${data.imagename}`;
      data.image2Url = data.image2 ? `${BACKEND_BASE_URL}/assets/section1/${data.image2}` : "";
      data.image3Url = data.image3 ? `${BACKEND_BASE_URL}/assets/section1/${data.image3}` : "";
      results.push({
        cardId: data["card-id"],
        imageUrl: data.imageUrl,
        title: data.title,
        tag: data.tag,
        description: data.description,
        author: data.author,
        readtime: data.readtime,
        date: data.date,
        keydetails: data.keydetails,
        para1: data.para1,
        image2Url: data.image2Url,
        title2: data.title2,
        para2: data.para2,
        image3Url: data.image3Url,
        title3: data.title3,
        para3: data.para3,
        title4: data.title4,
        para4: data.para4,
        Conclusion: data.Conclusion,
        overallRating: data.OverallRating,
        BlogRightImage: data.BlogRightImage,
        ForMainPage: data.ForMainPage,
        PopularPost: data.PopularPost,
      });
    })
    .on('end', () => {
      res.json(results);
    });
});

// Section 2 cards endpoint
app.get('/api/section2-cards', (req, res) => {
  const results = [];
  fs.createReadStream(path.resolve(__dirname, 'csv files/section2.csv'))
    .pipe(csv())
    .on('data', data => {
      data.imageUrl = `${BACKEND_BASE_URL}/assets/section2/${data.imagename}`;
      data.image2Url = data.image2 ? `${BACKEND_BASE_URL}/assets/section2/${data.image2}` : "";
      data.image3Url = data.image3 ? `${BACKEND_BASE_URL}/assets/section2/${data.image3}` : "";
      results.push({
        cardId: data["card-id"],
        imageUrl: data.imageUrl,
        title: data.title,
        tag: data.tag,
        description: data.description,
        author: data.author,
        readtime: data.readtime,
        date: data.date,
        keydetails: data.keydetails,
        para1: data.para1,
        image2Url: data.image2Url,
        title2: data.title2,
        para2: data.para2,
        image3Url: data.image3Url,
        title3: data.title3,
        para3: data.para3,
        title4: data.title4,
        para4: data.para4,
        Conclusion: data.Conclusion,
        overallRating: data.OverallRating,
        BlogRightImage: data.BlogRightImage,
        ForMainPage: data.ForMainPage,
        PopularPost: data.PopularPost,
      });
    })
    .on('end', () => {
      res.json(results);
    });
});

// Section 3 cards endpoint
app.get('/api/section3-cards', (req, res) => {
  const results = [];
  fs.createReadStream(path.resolve(__dirname, 'csv files/section3.csv'))
    .pipe(csv())
    .on('data', data => {
      data.imageUrl = `${BACKEND_BASE_URL}/assets/section3/${data.imagename}`;
      data.image2Url = data.image2 ? `${BACKEND_BASE_URL}/assets/section3/${data.image2}` : "";
      data.image3Url = data.image3 ? `${BACKEND_BASE_URL}/assets/section3/${data.image3}` : "";
      results.push({
        cardId: data["card-id"],
        imageUrl: data.imageUrl,
        title: data.title,
        tag: data.tag,
        description: data.description,
        author: data.author,
        readtime: data.readtime,
        date: data.date,
        keydetails: data.keydetails,
        para1: data.para1,
        image2Url: data.image2Url,
        title2: data.title2,
        para2: data.para2,
        image3Url: data.image3Url,
        title3: data.title3,
        para3: data.para3,
        title4: data.title4,
        para4: data.para4,
        Conclusion: data.Conclusion,
        overallRating: data.OverallRating,
        BlogRightImage: data.BlogRightImage,
        ForMainPage: data.ForMainPage,
        PopularPost: data.PopularPost,
      });
    })
    .on('end', () => {
      res.json(results);
    });
});

// Stories Endpoint
app.get('/api/stories', (req, res) => {
  const results = [];
  const filePath = path.resolve(__dirname, 'public/data/mystories.csv');
  const headers = [
    'storyid', 'storyauthor', 'dateofstory', 'genreofstory',
    'storylocation', 'titleofstory', 'storyimage', 'para1ofstory',
    'para2ofstory', 'para3ofstory'
  ];
  fs.createReadStream(filePath)
    .on('error', (err) => {
      console.error("Error reading stories CSV:", err);
      res.status(404).json({ error: 'Stories file not found. Please check if the file exists at public/data/mystories.csv' });
    })
    .pipe(csv({ separator: '\t', headers: headers, skipLines: 1 }))
    .on('data', data => {
      const imageUrl = data.storyimage ? `${BACKEND_BASE_URL}/assets/stories/${data.storyimage.trim()}` : "";
      results.push({ ...data, storyimage: imageUrl });
    })
    .on('end', () => {
      console.log(`Finished processing stories. Sending ${results.length} items.`);
      res.json(results);
    });
});

// Confessions Endpoint
app.get('/api/confessions', (req, res) => {
  const results = [];
  const filePath = path.resolve(__dirname, 'csv files/myconfessions.csv');
  const headers = [
    'confessionid', 'confessionauthor', 'dateofconfession', 'genreofconfession',
    'confessionlocation', 'titleofconfession', 'confessionimage', 'para1ofconfession',
    'para2ofconfession', 'para3ofconfession'
  ];
  fs.createReadStream(filePath)
    .on('error', (err) => {
      console.error("Error reading confessions CSV:", err);
      res.status(404).json({ error: 'Confessions file not found. Please check if the file exists at csv files/myconfessions.csv' });
    })
    .pipe(csv({ separator: '\t', headers: headers, skipLines: 1 }))
    .on('data', data => {
      if (
        !data.confessionid ||
        data.confessionid.toLowerCase().includes("title") ||
        data.confessionid.toLowerCase().includes("working in") ||
        data.confessionauthor === undefined ||
        data.confessionid.trim() === ""
      ) {
        return; // skip invalid or header row
      }
      data.confessionimage = data.confessionimage ? `${BACKEND_BASE_URL}/assets/experiences/${data.confessionimage.trim()}` : "";
      results.push(data);
    })
    .on('end', () => {
      res.json(results);
    });
});

// Banner API endpoint
app.get('/api/banners', (req, res) => {
  const results = [];
  const bannerCsvFile = path.resolve(__dirname, 'csv files/forbanner.csv');
  fs.createReadStream(bannerCsvFile)
    .pipe(csv())
    .on('data', data => {
      data.BannerImage = data.BannerImage ? `${BACKEND_BASE_URL}/assets/banners/${data.BannerImage}` : "";
      data.image2 = data.image2 ? `${BACKEND_BASE_URL}/assets/banners/${data.image2}` : "";
      data.image3 = data.image3 ? `${BACKEND_BASE_URL}/assets/banners/${data.image3}` : "";
      data.BlogRightImage = data.BlogRightImage ? `${BACKEND_BASE_URL}/assets/banners/${data.BlogRightImage}` : "";
      results.push({
        cardId: data["card-id"],
        title: data.title,
        tag: data.tag,
        description: data.description,
        BannerImage: data.BannerImage,
        para1: data.para1,
        image2: data.image2,
        para2: data.para2,
        image3: data.image3,
        para3: data.para3,
        para4: data.para4,
        BlogRightImage: data.BlogRightImage,
        ForMainPage: data.ForMainPage,
      });
    })
    .on('end', () => {
      res.json(results);
    })
    .on('error', error => {
      console.error('Error reading banner CSV:', error);
      res.status(500).json({ error: 'Failed to read banner data' });
    });
});

// Static Banner API endpoint
app.get('/api/staticbanner', (req, res) => {
  const results = [];
  const staticBannerCsvFile = path.resolve(__dirname, 'csv files/staticbanner.csv');
  fs.createReadStream(staticBannerCsvFile)
    .pipe(csv())
    .on('data', data => {
      data.StaticImage = data.StaticImage ? `${BACKEND_BASE_URL}/assets/staticbanner/${data.StaticImage}` : "";
      data.BlogRightImage = data.BlogRightImage ? `${BACKEND_BASE_URL}/assets/staticbanner/${data.BlogRightImage}` : "";
      results.push({
        cardId: data["card-id"],
        title: data.title,
        description: data.description,
        StaticImage: data.StaticImage,
        para1: data.para1,
        para2: data.para2,
        para3: data.para3,
        para4: data.para4,
        BlogRightImage: data.BlogRightImage,
      });
    })
    .on('end', () => {
      res.json(results);
    })
    .on('error', error => {
      console.error('Error reading staticbanner CSV:', error);
      res.status(500).json({ error: 'Failed to read static banner data' });
    });
});

// Contact POST endpoint
app.post('/api/contact', async (req, res) => {
  const { fullName, email, phone, address, country, message } = req.body;
  if (!fullName || !email || !message) {
    return res.status(400).json({ error: "Full name, Email and Message are required." });
  }
  try {
    const newContact = new Contact({ fullName, email, phone, address, country, message });
    await newContact.save();
    res.status(200).json({ message: "Contact form data saved successfully" });
  } catch (error) {
    console.error("Error saving contact form data:", error);
    res.status(500).json({ error: "Server error, please try again later." });
  }
});

// News CSV rendering endpoint
app.get('/api/news', (req, res) => {
  const results = [];
  const newsCsvFile = path.resolve(__dirname, 'csv files/news.csv');
  fs.createReadStream(newsCsvFile)
    .pipe(csv())
    .on('data', data => {
      results.push(data);
    })
    .on('end', () => {
      res.json(results);
    })
    .on('error', error => {
      console.error('Error reading news CSV:', error);
      res.status(500).json({ error: 'Failed to read news data' });
    });
});

// New Gita CSV endpoint
app.get('/api/gita', (req, res) => {
  const results = [];
  const gitaCsvFile = path.resolve(__dirname, 'csv files/Gita.csv');
  fs.createReadStream(gitaCsvFile)
    .pipe(csv())
    .on('data', (data) => {
      results.push(data);
    })
    .on('end', () => {
      res.json(results);
    })
    .on('error', (err) => {
      console.error('Error reading Gita CSV:', err);
      res.status(500).json({ error: 'Failed to read Gita data' });
    });
});

// New Gallery folders list endpoint - lists subfolders inside public/assets/gallery
app.get('/api/gallery/folders', (req, res) => {
  const galleryRoot = path.resolve(__dirname, 'public/assets/gallery');

  fs.readdir(galleryRoot, { withFileTypes: true }, (err, files) => {
    if (err) {
      console.error("Error reading gallery root folder:", err);
      return res.status(500).json({ error: 'Failed to read gallery folders' });
    }
    // Only directories
    const folders = files.filter(dirent => dirent.isDirectory()).map(dirent => dirent.name);
    res.json(folders);
  });
});

// New Gallery images list endpoint - lists image files within a folder
app.get('/api/gallery/folder/:folderName', (req, res) => {
  const folderName = req.params.folderName;
  const folderPath = path.resolve(__dirname, 'public/assets/gallery', folderName);

  fs.readdir(folderPath, { withFileTypes: true }, (err, files) => {
    if (err) {
      console.error("Error reading gallery folder:", err);
      return res.status(500).json({ error: 'Failed to read gallery images' });
    }
    // Only image files (basic extensions filter)
    const images = files
      .filter(dirent => dirent.isFile() && /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(dirent.name))
      .map(dirent => `${BACKEND_BASE_URL}/assets/gallery/${folderName}/${dirent.name}`);
    res.json(images);
  });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend API running on port ${PORT}`));
