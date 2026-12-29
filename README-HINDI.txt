MOVIE INDIA — GitHub Pages Setup

महत्वपूर्ण:
यह एक movie-discovery/catalog वेबसाइट है। यह फिल्में या पायरेटेड डाउनलोड फाइलें होस्ट नहीं करती।
Trending, Popular, Upcoming और Search को अपने-आप अपडेट करने के लिए TMDB API key जरूरी है।

A) TMDB API key लेना
1. https://www.themoviedb.org/ पर अकाउंट बनाओ।
2. Account Settings > API में जाओ।
3. API key के लिए आवेदन/रजिस्ट्रेशन पूरा करो।
4. मिलने वाली API Key (v3 auth) कॉपी करो।
5. इस ZIP में app.js खोलो और यह लाइन खोजो:
   const API_KEY = "PASTE_YOUR_TMDB_API_KEY_HERE";
6. PASTE_YOUR... की जगह अपनी API key डालो। quotes रहने दो।
   ध्यान: ब्राउज़र में रखी API key सार्वजनिक मानी जाती है। इसे निजी/भुगतान वाले सिस्टम के लिए इस्तेमाल न करो।

B) GitHub पर फाइलें डालना (मोबाइल से)
1. https://github.com/ खोलकर लॉगिन करो।
2. + > New repository चुनो।
3. Repository name: Movie-India
4. Public चुनो, Add README चाहो तो ON रखो, Create repository दबाओ।
5. Repository में Add file > Upload files चुनो।
6. ZIP को पहले फोन में extract करो। ZIP खुद अपलोड मत करना।
7. MOVIE-INDIA फोल्डर के अंदर की फाइलें/फोल्डर अपलोड करो:
   index.html, style.css, app.js, README-HINDI.txt, assets (अगर हो)।
   index.html repository के root में होना चाहिए।
8. Commit changes दबाओ।

C) GitHub Pages चालू करना
1. Repository > Settings > Pages खोलो।
2. Build and deployment में Source: Deploy from a branch चुनो।
3. Branch: main और folder: / (root) चुनो।
4. Save दबाओ।
5. थोड़ी देर बाद Pages में दिखने वाला https://USERNAME.github.io/Movie-India/ लिंक खोलो।

Auto update कैसे होगा?
- TMDB से हर बार पेज खुलने पर movie lists लोड होती हैं।
- पेज खुला रहने पर हर 6 घंटे में refresh होता है।
- नई फिल्में TMDB पर उपलब्ध होने के बाद अगली लोडिंग में दिखेंगी।
- GitHub पर फाइलें रोज़ बदलने की जरूरत नहीं।

यदि कोई समस्या आए तो GitHub Pages URL और error का screenshot साझा करो।
