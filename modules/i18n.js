const dictionaries = {
  en: {
    live: "LIVE", global_snapshot: "A living planet, at a glance", home_title: "Earth, in balance.", home_subtitle: "The air you breathe. The water you need. The weather ahead.",
    search_label: "Search a city or place", search: "Search", search_placeholder: "Search any city or place", use_location: "Use my location", location_privacy: "Your location is used only to request local forecasts.",
    choose_place: "Choose a place or use your location to see live conditions.", searching: "Finding places…", no_results: "No matching places found. Try a nearby town or a different spelling.", search_error: "Place search is unavailable right now. Check your connection and try again.",
    location_loading: "Finding your location…", location_error: "We couldn't access your location. Check browser permission or search for a place.", loading_weather: "Gathering live weather and air data…", weather_error: "Live conditions are unavailable right now. Check your connection and try again.",
    current_conditions: "CURRENT CONDITIONS", wind: "Wind", humidity: "Humidity", local_time: "Local time", air_quality: "AIR QUALITY", breathe_well: "Breathe well.", ozone: "Ozone", index: "index",
    water_rain: "WATER & RAIN", water_in_motion: "Water in motion.", rain_chance: "Rain chance", dew_point: "Dew point", comfort_signal: "Comfort signal", uv_index: "UV index", soil_moisture: "Soil moisture", topsoil: "Topsoil · 0–7 cm",
    forecast: "FORECAST", ahead_in_rhythm: "Ahead, in rhythm.", hours_24: "24 hours", days_7: "7 days", temperature: "Temperature", precipitation: "Precipitation", ad_placeholder: "A quieter place for future partners",
    bioforge_guide: "BIOFORGE GUIDE", advisor_title: "Small signals. Better choices.", advisor_subtitle: "Practical, general guidance shaped by the conditions around you.",
    guidance_waiting: "Your local guide is waiting.", guidance_waiting_copy: "Choose a city on Home to turn live conditions into a few useful nudges.", explore_conditions: "Explore conditions",
    general_info: "General information", advice_disclaimer: "Bio-Advisor offers broad environmental context, not medical or emergency advice. Follow local health guidance, and seek professional care for health concerns.",
    ai_copy: "A thoughtful AI workspace is on the horizon. Bring your own key in Phase 2; no data is sent anywhere today.",
    your_bioforge: "YOUR BIOFORGE", vault_title: "A little atlas of yours.", vault_subtitle: "Saved places and daily snapshots stay on this device.", saved_places: "SAVED PLACES", your_world: "Your world.",
    field_notes: "FIELD NOTES", daily_logs: "Daily logs.", log_today: "Log today", logs_copy: "Save a small snapshot of the current air and weather conditions.", your_data: "YOUR DATA", portable_by_design: "Portable by design.",
    backup_copy: "Your vault stays in this browser. Export a JSON backup to move it; importing replaces your current saved data.", export_backup: "Export backup", import_backup: "Import backup",
    make_it_yours: "MAKE IT YOURS", settings_title: "Your rhythm, your way.", settings_subtitle: "A few thoughtful choices to make BioForge feel like home.",
    appearance: "Appearance", theme: "Theme", theme_copy: "Choose a softer night or a brighter day.", dark: "Dark", daylight: "Daylight", system: "System", language: "Language", language_copy: "The app interface language.",
    units: "Units", units_copy: "Choose your preferred measurement system.", metric: "Metric", imperial: "Imperial", about: "About BioForge", share_app: "Share the app", share_copy: "Pass a little planetary perspective along.",
    privacy: "Privacy policy", privacy_copy: "How this app handles information.", data_and_sources: "Data & sources", source_copy: "Forecast and air-quality data is provided by Open-Meteo. This app is static and does not use a paid backend or require an API key.",
    made_for_earth: "Made for Earth, everywhere.", home: "Home", advisor: "Advisor", vault: "Vault", settings: "Settings",
    favorite_saved: "Place saved to your Vault.", favorite_exists: "This place is already in your Vault.", favorite_removed: "Place removed from your Vault.", no_favorites: "No saved places yet. Save a place from its live conditions.",
    no_logs: "No field notes yet. Save a snapshot when you have live conditions.", log_saved: "Today's conditions saved to Field Notes.", log_exists: "Today's snapshot is already in Field Notes.",
    import_success: "Backup imported. Your saved places and notes are updated.", import_error: "That backup could not be read. Choose a valid BioForge JSON backup.", export_error: "Your backup could not be exported.",
    shared: "Share link ready.", share_error: "Sharing isn't available here. Copy this link: https://sbrbioforge.com",
    healthy: "Good", moderate: "Moderate", sensitive: "Sensitive groups", unhealthy: "Unhealthy", very_unhealthy: "Very unhealthy", hazardous: "Hazardous",
    aq_good: "Air quality is good. Enjoy your usual outdoor plans.", aq_moderate: "Most people can enjoy the outdoors. Sensitive people may prefer lighter activity if they feel symptoms.", aq_sensitive: "Sensitive groups may want to reduce prolonged or intense outdoor activity.", aq_unhealthy: "Consider shorter, gentler outdoor activity; sensitive groups should take extra care.", aq_very_unhealthy: "Reduce prolonged outdoor exertion and follow local air-quality guidance.", aq_hazardous: "Avoid strenuous outdoor activity and follow local public-health guidance.",
    uv_low: "Low exposure", uv_moderate: "Use shade at midday", uv_high: "Shade and sun protection help", uv_very_high: "Extra sun protection advised", uv_extreme: "Limit peak-sun exposure",
    hydration_hot: "Warm conditions can increase fluid needs. Drink regularly and follow your body's cues; needs vary by person and activity.", hydration_normal: "Keep water nearby and drink to thirst. Hydration needs vary with activity, health, and climate.",
    advisor_air: "Air & outdoor time", advisor_rain: "Rain & route", advisor_sun: "Sun & UV", advisor_comfort: "Comfort & hydration",
    place: "Place", today: "Today", tomorrow: "Tomorrow", saved: "Saved", remove: "Remove", loading: "Loading", error: "Error", unknown: "Unknown",
    clear_search: "Clear search", aqi_level: "Air quality", feels_like: "Feels like", snow: "Snow", rain: "Rain", sunny: "Clear sky", mainly_clear: "Mostly clear", partly_cloudy: "Partly cloudy", overcast: "Overcast", fog: "Fog", drizzle: "Drizzle", freezing_drizzle: "Freezing drizzle", showers: "Rain showers", freezing_rain: "Freezing rain", snow_fall: "Snowfall", snow_showers: "Snow showers", thunderstorm: "Thunderstorm", weather: "Weather",
    no_forecast: "Forecast details are not available.", imported_confirm: "Import this backup and replace the saved places and logs on this device?",
    updated_at: "Updated", storage_error: "This browser could not save your data. Check available storage and try again.",
    my_location: "My location", search_minimum: "Type at least two characters to search.",
    air_data_unavailable: "Air-quality readings are not available for this place right now.",
    air_service_unavailable: "Weather is available, but air-quality data could not be reached.",
    rain_advice: "Consider a rain layer for your next trip.", dry_advice: "No measurable precipitation is reported right now. Check the hourly outlook before heading out."
  },
  hi: {
    live: "लाइव", global_snapshot: "जीवंत पृथ्वी, एक नज़र में", home_title: "संतुलन में पृथ्वी।", home_subtitle: "आपकी हवा। आपका पानी। आने वाला मौसम।",
    search_label: "शहर या स्थान खोजें", search: "खोजें", search_placeholder: "कोई भी शहर या स्थान खोजें", use_location: "मेरी लोकेशन इस्तेमाल करें", location_privacy: "आपकी लोकेशन का उपयोग केवल स्थानीय पूर्वानुमान के लिए होता है।",
    choose_place: "लाइव जानकारी देखने के लिए कोई जगह चुनें या अपनी लोकेशन इस्तेमाल करें।", searching: "जगहें खोज रहे हैं…", no_results: "कोई मेल खाती जगह नहीं मिली। पास का शहर या दूसरी वर्तनी आज़माएँ।", search_error: "अभी जगह खोजना उपलब्ध नहीं है। कनेक्शन जाँचकर फिर कोशिश करें।",
    location_loading: "आपकी लोकेशन खोज रहे हैं…", location_error: "लोकेशन नहीं मिल सकी। ब्राउज़र अनुमति जाँचें या जगह खोजें।", loading_weather: "लाइव मौसम और हवा की जानकारी ला रहे हैं…", weather_error: "अभी लाइव जानकारी उपलब्ध नहीं है। कनेक्शन जाँचकर फिर कोशिश करें।",
    current_conditions: "अभी की स्थिति", wind: "हवा", humidity: "नमी", local_time: "स्थानीय समय", air_quality: "हवा की गुणवत्ता", breathe_well: "साफ़ साँस लें।", ozone: "ओज़ोन", index: "सूचकांक",
    water_rain: "पानी और बारिश", water_in_motion: "बहता पानी।", rain_chance: "बारिश की संभावना", dew_point: "ओसांक", comfort_signal: "आराम का संकेत", uv_index: "यूवी सूचकांक", soil_moisture: "मिट्टी की नमी", topsoil: "ऊपरी मिट्टी · 0–7 सेमी",
    forecast: "पूर्वानुमान", ahead_in_rhythm: "आगे का मौसम।", hours_24: "24 घंटे", days_7: "7 दिन", temperature: "तापमान", precipitation: "वर्षा", ad_placeholder: "भविष्य के साझेदारों के लिए शांत जगह",
    bioforge_guide: "बायोफोर्ज मार्गदर्शक", advisor_title: "छोटे संकेत। बेहतर विकल्प।", advisor_subtitle: "आपके आसपास की परिस्थितियों पर आधारित सामान्य सुझाव।",
    guidance_waiting: "आपका स्थानीय मार्गदर्शक तैयार है।", guidance_waiting_copy: "लाइव परिस्थितियों से सुझाव पाने के लिए होम पर शहर चुनें।", explore_conditions: "परिस्थितियाँ देखें",
    general_info: "सामान्य जानकारी", advice_disclaimer: "बायो-एडवाइज़र सामान्य पर्यावरणीय जानकारी देता है, चिकित्सा या आपातकालीन सलाह नहीं। स्थानीय स्वास्थ्य निर्देशों का पालन करें।",
    ai_copy: "एक उपयोगी AI कार्यक्षेत्र जल्द आ रहा है। चरण 2 में अपनी API key जोड़ें; अभी कोई डेटा कहीं नहीं भेजा जाता।",
    your_bioforge: "आपका बायोफोर्ज", vault_title: "आपका छोटा-सा एटलस।", vault_subtitle: "सहेजी गई जगहें और दैनिक नोट इसी डिवाइस पर रहते हैं।", saved_places: "सहेजी गई जगहें", your_world: "आपकी दुनिया।",
    field_notes: "मैदानी नोट्स", daily_logs: "दैनिक नोट।", log_today: "आज का नोट", logs_copy: "वर्तमान हवा और मौसम की छोटी झलक सहेजें।", your_data: "आपका डेटा", portable_by_design: "डेटा आपके साथ।",
    backup_copy: "आपका वॉल्ट इसी ब्राउज़र में रहता है। JSON बैकअप निर्यात करें; आयात करने पर मौजूदा सहेजा डेटा बदलेगा।", export_backup: "बैकअप निर्यात", import_backup: "बैकअप आयात",
    make_it_yours: "अपनी पसंद बनाएँ", settings_title: "आपकी पसंद, आपकी दुनिया।", settings_subtitle: "बायोफोर्ज को अपने जैसा बनाने के लिए कुछ विकल्प।",
    appearance: "दिखावट", theme: "थीम", theme_copy: "रात का सुकून या दिन की रौशनी चुनें।", dark: "डार्क", daylight: "दिन का उजाला", system: "सिस्टम", language: "भाषा", language_copy: "ऐप की भाषा।",
    units: "इकाइयाँ", units_copy: "अपनी पसंद की माप प्रणाली चुनें।", metric: "मेट्रिक", imperial: "इम्पीरियल", about: "बायोफोर्ज के बारे में", share_app: "ऐप साझा करें", share_copy: "पृथ्वी की एक झलक दूसरों तक पहुँचाएँ।",
    privacy: "गोपनीयता नीति", privacy_copy: "यह ऐप जानकारी कैसे संभालता है।", data_and_sources: "डेटा और स्रोत", source_copy: "मौसम और वायु गुणवत्ता का डेटा Open-Meteo से आता है। ऐप स्थिर है; भुगतान वाला बैकएंड या API key आवश्यक नहीं।",
    made_for_earth: "हर जगह पृथ्वी के लिए।", home: "होम", advisor: "सलाह", vault: "वॉल्ट", settings: "सेटिंग",
    favorite_saved: "जगह आपके वॉल्ट में सहेजी गई।", favorite_exists: "यह जगह पहले से वॉल्ट में है।", favorite_removed: "जगह वॉल्ट से हटाई गई।", no_favorites: "अभी कोई जगह सहेजी नहीं है। लाइव स्थिति से जगह सहेजें।",
    no_logs: "अभी कोई नोट नहीं है। लाइव जानकारी मिलने पर झलक सहेजें।", log_saved: "आज की स्थिति फ़ील्ड नोट्स में सहेजी गई।", log_exists: "आज की झलक पहले से फ़ील्ड नोट्स में है।",
    import_success: "बैकअप आयात हुआ। सहेजी जगहें और नोट अपडेट हुए।", import_error: "बैकअप पढ़ा नहीं जा सका। सही BioForge JSON बैकअप चुनें।", export_error: "बैकअप निर्यात नहीं हो सका।",
    shared: "साझा करने का लिंक तैयार है।", share_error: "यहाँ साझा करना उपलब्ध नहीं। यह लिंक कॉपी करें: https://sbrbioforge.com",
    healthy: "अच्छी", moderate: "मध्यम", sensitive: "संवेदनशील समूह", unhealthy: "खराब", very_unhealthy: "बहुत खराब", hazardous: "खतरनाक",
    aq_good: "हवा अच्छी है। सामान्य बाहरी गतिविधियों का आनंद लें।", aq_moderate: "अधिकतर लोग बाहर जा सकते हैं। संवेदनशील लोग लक्षण महसूस होने पर हल्की गतिविधि चुनें।", aq_sensitive: "संवेदनशील समूह लंबे या कठिन बाहरी व्यायाम को कम कर सकते हैं।", aq_unhealthy: "बाहरी गतिविधि कम और हल्की रखें; संवेदनशील लोग विशेष सावधानी बरतें।", aq_very_unhealthy: "लंबे बाहरी परिश्रम से बचें और स्थानीय सलाह मानें।", aq_hazardous: "कठिन बाहरी गतिविधि से बचें और स्थानीय स्वास्थ्य निर्देश मानें।",
    uv_low: "कम जोखिम", uv_moderate: "दोपहर में छाया चुनें", uv_high: "छाया और धूप से बचाव करें", uv_very_high: "अतिरिक्त धूप सुरक्षा ज़रूरी", uv_extreme: "तेज़ धूप में बाहर कम रहें",
    hydration_hot: "गर्मी में पानी की ज़रूरत बढ़ सकती है। नियमित पानी पिएँ; ज़रूरत व्यक्ति और गतिविधि पर निर्भर करती है।", hydration_normal: "पानी पास रखें और प्यास के अनुसार पिएँ। ज़रूरत गतिविधि, स्वास्थ्य और मौसम पर निर्भर करती है।",
    advisor_air: "हवा और बाहरी समय", advisor_rain: "बारिश और रास्ता", advisor_sun: "धूप और यूवी", advisor_comfort: "आराम और पानी",
    place: "जगह", today: "आज", tomorrow: "कल", saved: "सहेजा", remove: "हटाएँ", loading: "लोड हो रहा है", error: "त्रुटि", unknown: "अज्ञात",
    clear_search: "खोज साफ़ करें", aqi_level: "वायु गुणवत्ता", feels_like: "महसूस होता है", snow: "बर्फ़", rain: "बारिश", sunny: "साफ़ आसमान", mainly_clear: "अधिकतर साफ़", partly_cloudy: "आंशिक बादल", overcast: "बादल", fog: "कोहरा", drizzle: "बूंदाबांदी", freezing_drizzle: "जमने वाली बूंदाबांदी", showers: "बारिश की बौछार", freezing_rain: "जमने वाली बारिश", snow_fall: "बर्फ़बारी", snow_showers: "बर्फ़ की बौछार", thunderstorm: "तूफ़ान", weather: "मौसम",
    no_forecast: "पूर्वानुमान विवरण उपलब्ध नहीं है।", imported_confirm: "इस बैकअप से इस डिवाइस पर सहेजी जगहें और नोट बदलें?",
    updated_at: "अपडेट", storage_error: "ब्राउज़र डेटा सहेज नहीं सका। उपलब्ध स्टोरेज जाँचकर फिर कोशिश करें।",
    my_location: "मेरी लोकेशन", search_minimum: "खोजने के लिए कम से कम दो अक्षर लिखें।",
    air_data_unavailable: "इस जगह के लिए अभी वायु गुणवत्ता की जानकारी उपलब्ध नहीं है।",
    air_service_unavailable: "मौसम उपलब्ध है, लेकिन वायु गुणवत्ता की जानकारी नहीं मिल सकी।",
    rain_advice: "बाहर निकलते समय बारिश से बचाव रखें।", dry_advice: "अभी मापने योग्य वर्षा नहीं है। निकलने से पहले प्रति घंटा पूर्वानुमान देखें।"
  },
  ar: {
    live: "مباشر", global_snapshot: "كوكب حي، في لمحة", home_title: "الأرض في توازن.", home_subtitle: "هواؤك. مياهك. الطقس القادم.",
    search_label: "ابحث عن مدينة أو مكان", search: "بحث", search_placeholder: "ابحث عن أي مدينة أو مكان", use_location: "استخدم موقعي", location_privacy: "يُستخدم موقعك لطلب التوقعات المحلية فقط.",
    choose_place: "اختر مكانًا أو استخدم موقعك لعرض الظروف المباشرة.", searching: "جارٍ البحث عن الأماكن…", no_results: "لم يتم العثور على مكان مطابق. جرّب مدينة قريبة أو تهجئة أخرى.", search_error: "البحث عن الأماكن غير متاح الآن. تحقق من الاتصال وحاول مجددًا.",
    location_loading: "جارٍ تحديد موقعك…", location_error: "تعذر الوصول إلى موقعك. تحقق من إذن المتصفح أو ابحث عن مكان.", loading_weather: "جارٍ جلب بيانات الطقس وجودة الهواء…", weather_error: "الظروف المباشرة غير متاحة الآن. تحقق من الاتصال وحاول مجددًا.",
    current_conditions: "الظروف الحالية", wind: "الرياح", humidity: "الرطوبة", local_time: "التوقيت المحلي", air_quality: "جودة الهواء", breathe_well: "تنفّس براحة.", ozone: "الأوزون", index: "المؤشر",
    water_rain: "الماء والمطر", water_in_motion: "الماء في حركة.", rain_chance: "احتمال المطر", dew_point: "نقطة الندى", comfort_signal: "مؤشر الراحة", uv_index: "مؤشر الأشعة فوق البنفسجية", soil_moisture: "رطوبة التربة", topsoil: "الطبقة السطحية · 0–7 سم",
    forecast: "التوقعات", ahead_in_rhythm: "إيقاع الأيام القادمة.", hours_24: "٢٤ ساعة", days_7: "٧ أيام", temperature: "الحرارة", precipitation: "الهطول", ad_placeholder: "مساحة هادئة للشركاء مستقبلًا",
    bioforge_guide: "دليل بايوفورج", advisor_title: "إشارات صغيرة. خيارات أفضل.", advisor_subtitle: "إرشادات عامة وعملية مستمدة من الظروف المحيطة بك.",
    guidance_waiting: "دليلك المحلي بانتظارك.", guidance_waiting_copy: "اختر مدينة من الصفحة الرئيسية لتحويل الظروف المباشرة إلى نصائح مفيدة.", explore_conditions: "استكشف الظروف",
    general_info: "معلومات عامة", advice_disclaimer: "يقدم المستشار سياقًا بيئيًا عامًا، وليس نصيحة طبية أو طارئة. اتبع الإرشادات الصحية المحلية واستشر مختصًا عند الحاجة.",
    ai_copy: "مساحة ذكاء اصطناعي مدروسة قادمة. أضف مفتاحك في المرحلة الثانية؛ لا تُرسل أي بيانات حاليًا.",
    your_bioforge: "بايوفورج الخاص بك", vault_title: "أطلسك الصغير.", vault_subtitle: "تبقى الأماكن واللقطات اليومية المحفوظة على هذا الجهاز.", saved_places: "الأماكن المحفوظة", your_world: "عالمك.",
    field_notes: "ملاحظات ميدانية", daily_logs: "السجل اليومي.", log_today: "سجّل اليوم", logs_copy: "احفظ لقطة صغيرة عن حالة الهواء والطقس الحالية.", your_data: "بياناتك", portable_by_design: "بياناتك معك.",
    backup_copy: "تبقى خزنتك في هذا المتصفح. صدّر نسخة JSON لنقلها؛ الاستيراد يستبدل البيانات المحفوظة الحالية.", export_backup: "تصدير نسخة", import_backup: "استيراد نسخة",
    make_it_yours: "اجعله لك", settings_title: "إيقاعك، بطريقتك.", settings_subtitle: "خيارات بسيطة تجعل بايوفورج أقرب إليك.",
    appearance: "المظهر", theme: "السمة", theme_copy: "اختر هدوء الليل أو إشراقة النهار.", dark: "داكن", daylight: "نهاري", system: "النظام", language: "اللغة", language_copy: "لغة واجهة التطبيق.",
    units: "الوحدات", units_copy: "اختر نظام القياس المفضل.", metric: "متري", imperial: "إمبراطوري", about: "عن بايوفورج", share_app: "مشاركة التطبيق", share_copy: "شارك منظورًا صغيرًا عن كوكبنا.",
    privacy: "سياسة الخصوصية", privacy_copy: "كيف يتعامل التطبيق مع المعلومات.", data_and_sources: "البيانات والمصادر", source_copy: "تقدم Open-Meteo بيانات الطقس وجودة الهواء. التطبيق ثابت ولا يحتاج إلى خادم مدفوع أو مفتاح API.",
    made_for_earth: "من أجل الأرض في كل مكان.", home: "الرئيسية", advisor: "المستشار", vault: "الخزنة", settings: "الإعدادات",
    favorite_saved: "تم حفظ المكان في خزنتك.", favorite_exists: "هذا المكان محفوظ بالفعل.", favorite_removed: "تمت إزالة المكان من الخزنة.", no_favorites: "لا توجد أماكن محفوظة بعد. احفظ مكانًا من ظروفه المباشرة.",
    no_logs: "لا توجد ملاحظات بعد. احفظ لقطة عند توفر الظروف المباشرة.", log_saved: "تم حفظ ظروف اليوم في الملاحظات.", log_exists: "لقطة اليوم محفوظة بالفعل.",
    import_success: "تم استيراد النسخة الاحتياطية وتحديث الأماكن والملاحظات.", import_error: "تعذرت قراءة النسخة. اختر ملف BioForge JSON صالحًا.", export_error: "تعذر تصدير النسخة الاحتياطية.",
    shared: "رابط المشاركة جاهز.", share_error: "المشاركة غير متاحة هنا. انسخ الرابط: https://sbrbioforge.com",
    healthy: "جيد", moderate: "متوسط", sensitive: "للفئات الحساسة", unhealthy: "غير صحي", very_unhealthy: "غير صحي جدًا", hazardous: "خطير",
    aq_good: "جودة الهواء جيدة. استمتع بنشاطك المعتاد في الخارج.", aq_moderate: "يمكن لمعظم الناس الخروج. قد يفضل الأشخاص الحساسون نشاطًا أخف عند ظهور أعراض.", aq_sensitive: "قد تقلل الفئات الحساسة النشاط الخارجي الطويل أو الشديد.", aq_unhealthy: "فكر في نشاط خارجي أقصر وأخف، وعلى الفئات الحساسة توخي الحذر.", aq_very_unhealthy: "قلل المجهود الطويل في الخارج واتبع الإرشادات المحلية.", aq_hazardous: "تجنب النشاط المجهد في الخارج واتبع إرشادات الصحة العامة المحلية.",
    uv_low: "تعرض منخفض", uv_moderate: "اختر الظل وقت الظهيرة", uv_high: "الظل والحماية من الشمس مفيدان", uv_very_high: "يوصى بحماية إضافية", uv_extreme: "قلل التعرض للشمس وقت الذروة",
    hydration_hot: "قد تزيد الحرارة الحاجة إلى السوائل. اشرب بانتظام؛ فالاحتياج يختلف حسب الشخص والنشاط.", hydration_normal: "احتفظ بالماء واشرب عند العطش. تختلف الحاجة حسب النشاط والصحة والمناخ.",
    advisor_air: "الهواء والوقت في الخارج", advisor_rain: "المطر والطريق", advisor_sun: "الشمس والأشعة", advisor_comfort: "الراحة والترطيب",
    place: "المكان", today: "اليوم", tomorrow: "غدًا", saved: "محفوظ", remove: "إزالة", loading: "جارٍ التحميل", error: "خطأ", unknown: "غير معروف",
    clear_search: "مسح البحث", aqi_level: "جودة الهواء", feels_like: "المحسوسة", snow: "ثلج", rain: "مطر", sunny: "سماء صافية", mainly_clear: "صحو غالبًا", partly_cloudy: "غائم جزئيًا", overcast: "غائم", fog: "ضباب", drizzle: "رذاذ", freezing_drizzle: "رذاذ متجمد", showers: "زخات مطر", freezing_rain: "مطر متجمد", snow_fall: "تساقط ثلوج", snow_showers: "زخات ثلجية", thunderstorm: "عاصفة رعدية", weather: "الطقس",
    no_forecast: "تفاصيل التوقعات غير متاحة.", imported_confirm: "هل تريد استيراد هذه النسخة واستبدال الأماكن والسجلات المحفوظة على هذا الجهاز؟",
    updated_at: "تم التحديث", storage_error: "تعذر على المتصفح حفظ بياناتك. تحقق من مساحة التخزين وحاول مجددًا.",
    my_location: "موقعي", search_minimum: "اكتب حرفين على الأقل للبحث.",
    air_data_unavailable: "قراءات جودة الهواء غير متاحة لهذا المكان حاليًا.",
    air_service_unavailable: "بيانات الطقس متاحة، لكن تعذر الوصول إلى بيانات جودة الهواء.",
    rain_advice: "فكر في حمل ما يقيك من المطر عند الخروج.", dry_advice: "لا يوجد هطول ملحوظ الآن. تحقق من التوقعات الساعية قبل الخروج."
  },
  es: {
    live: "EN VIVO", global_snapshot: "Un planeta vivo, de un vistazo", home_title: "La Tierra en equilibrio.", home_subtitle: "El aire que respiras. El agua que necesitas. El tiempo que viene.",
    search_label: "Busca una ciudad o lugar", search: "Buscar", search_placeholder: "Busca cualquier ciudad o lugar", use_location: "Usar mi ubicación", location_privacy: "Tu ubicación solo se usa para consultar el pronóstico local.",
    choose_place: "Elige un lugar o usa tu ubicación para ver las condiciones actuales.", searching: "Buscando lugares…", no_results: "No encontramos lugares. Prueba con una ciudad cercana o una variante del nombre.", search_error: "La búsqueda no está disponible. Comprueba tu conexión e inténtalo de nuevo.",
    location_loading: "Buscando tu ubicación…", location_error: "No pudimos acceder a tu ubicación. Revisa el permiso del navegador o busca un lugar.", loading_weather: "Consultando el tiempo y la calidad del aire…", weather_error: "Las condiciones actuales no están disponibles. Comprueba tu conexión e inténtalo de nuevo.",
    current_conditions: "CONDICIONES ACTUALES", wind: "Viento", humidity: "Humedad", local_time: "Hora local", air_quality: "CALIDAD DEL AIRE", breathe_well: "Respira mejor.", ozone: "Ozono", index: "índice",
    water_rain: "AGUA Y LLUVIA", water_in_motion: "Agua en movimiento.", rain_chance: "Prob. de lluvia", dew_point: "Punto de rocío", comfort_signal: "Señal de confort", uv_index: "Índice UV", soil_moisture: "Humedad del suelo", topsoil: "Capa superior · 0–7 cm",
    forecast: "PRONÓSTICO", ahead_in_rhythm: "Lo que viene.", hours_24: "24 horas", days_7: "7 días", temperature: "Temperatura", precipitation: "Precipitación", ad_placeholder: "Un espacio tranquilo para futuros socios",
    bioforge_guide: "GUÍA BIOFORGE", advisor_title: "Pequeñas señales. Mejores decisiones.", advisor_subtitle: "Consejos generales y prácticos según las condiciones que te rodean.",
    guidance_waiting: "Tu guía local está lista.", guidance_waiting_copy: "Elige una ciudad en Inicio para convertir las condiciones actuales en consejos útiles.", explore_conditions: "Ver condiciones",
    general_info: "Información general", advice_disclaimer: "Bio-Advisor ofrece contexto ambiental general, no consejos médicos ni de emergencia. Sigue las recomendaciones sanitarias locales y consulta a un profesional si lo necesitas.",
    ai_copy: "Pronto llegará un espacio de IA pensado con cuidado. Usa tu propia clave en la fase 2; hoy no se envían datos.",
    your_bioforge: "TU BIOFORGE", vault_title: "Tu pequeño atlas.", vault_subtitle: "Los lugares y registros guardados permanecen en este dispositivo.", saved_places: "LUGARES GUARDADOS", your_world: "Tu mundo.",
    field_notes: "NOTAS DE CAMPO", daily_logs: "Registros diarios.", log_today: "Registrar hoy", logs_copy: "Guarda una pequeña instantánea del aire y el tiempo actuales.", your_data: "TUS DATOS", portable_by_design: "Portátil por diseño.",
    backup_copy: "Tu bóveda permanece en este navegador. Exporta una copia JSON para moverla; importar sustituye los datos guardados actuales.", export_backup: "Exportar copia", import_backup: "Importar copia",
    make_it_yours: "HAZLO TUYO", settings_title: "A tu ritmo, a tu manera.", settings_subtitle: "Unas opciones sencillas para sentir BioForge como propio.",
    appearance: "Apariencia", theme: "Tema", theme_copy: "Elige una noche tranquila o un día luminoso.", dark: "Oscuro", daylight: "Diurno", system: "Sistema", language: "Idioma", language_copy: "Idioma de la aplicación.",
    units: "Unidades", units_copy: "Elige tu sistema de medición preferido.", metric: "Métrico", imperial: "Imperial", about: "Acerca de BioForge", share_app: "Compartir la app", share_copy: "Comparte otra perspectiva de nuestro planeta.",
    privacy: "Política de privacidad", privacy_copy: "Cómo gestiona la información esta app.", data_and_sources: "Datos y fuentes", source_copy: "Open-Meteo proporciona datos del tiempo y la calidad del aire. La app es estática y no requiere backend de pago ni clave API.",
    made_for_earth: "Hecho para la Tierra, en todas partes.", home: "Inicio", advisor: "Consejos", vault: "Bóveda", settings: "Ajustes",
    favorite_saved: "Lugar guardado en tu bóveda.", favorite_exists: "Este lugar ya está guardado.", favorite_removed: "Lugar eliminado de la bóveda.", no_favorites: "Aún no hay lugares guardados. Guarda uno desde sus condiciones actuales.",
    no_logs: "Aún no hay notas. Guarda una instantánea cuando tengas condiciones actuales.", log_saved: "Las condiciones de hoy se guardaron en Notas.", log_exists: "La instantánea de hoy ya está guardada.",
    import_success: "Copia importada. Se actualizaron los lugares y las notas.", import_error: "No se pudo leer la copia. Elige un archivo JSON válido de BioForge.", export_error: "No se pudo exportar la copia.",
    shared: "Enlace listo para compartir.", share_error: "No se puede compartir aquí. Copia este enlace: https://sbrbioforge.com",
    healthy: "Buena", moderate: "Moderada", sensitive: "Grupos sensibles", unhealthy: "Insalubre", very_unhealthy: "Muy insalubre", hazardous: "Peligrosa",
    aq_good: "La calidad del aire es buena. Disfruta de tus actividades habituales al aire libre.", aq_moderate: "La mayoría puede salir. Si eres sensible, elige una actividad más ligera si notas síntomas.", aq_sensitive: "Los grupos sensibles pueden reducir la actividad intensa o prolongada al aire libre.", aq_unhealthy: "Considera actividades más cortas y suaves; los grupos sensibles deben tener más cuidado.", aq_very_unhealthy: "Reduce el esfuerzo prolongado al aire libre y sigue las recomendaciones locales.", aq_hazardous: "Evita el esfuerzo intenso al aire libre y sigue las recomendaciones de salud pública.",
    uv_low: "Exposición baja", uv_moderate: "Busca sombra al mediodía", uv_high: "Usa sombra y protección solar", uv_very_high: "Se recomienda protección adicional", uv_extreme: "Limita la exposición al sol intenso",
    hydration_hot: "El calor puede aumentar la necesidad de líquidos. Bebe con regularidad; depende de cada persona y actividad.", hydration_normal: "Ten agua a mano y bebe cuando tengas sed. Las necesidades dependen de actividad, salud y clima.",
    advisor_air: "Aire y tiempo al aire libre", advisor_rain: "Lluvia y desplazamientos", advisor_sun: "Sol e índice UV", advisor_comfort: "Confort e hidratación",
    place: "Lugar", today: "Hoy", tomorrow: "Mañana", saved: "Guardado", remove: "Eliminar", loading: "Cargando", error: "Error", unknown: "Desconocido",
    clear_search: "Borrar búsqueda", aqi_level: "Calidad del aire", feels_like: "Sensación térmica", snow: "Nieve", rain: "Lluvia", sunny: "Despejado", mainly_clear: "Mayormente despejado", partly_cloudy: "Parcialmente nublado", overcast: "Nublado", fog: "Niebla", drizzle: "Llovizna", freezing_drizzle: "Llovizna helada", showers: "Chubascos", freezing_rain: "Lluvia helada", snow_fall: "Nevada", snow_showers: "Chubascos de nieve", thunderstorm: "Tormenta", weather: "Tiempo",
    no_forecast: "El pronóstico detallado no está disponible.", imported_confirm: "¿Importar esta copia y reemplazar los lugares y registros guardados en este dispositivo?",
    updated_at: "Actualizado", storage_error: "El navegador no pudo guardar tus datos. Comprueba el espacio disponible e inténtalo de nuevo.",
    my_location: "Mi ubicación", search_minimum: "Escribe al menos dos caracteres para buscar.",
    air_data_unavailable: "Las lecturas de calidad del aire no están disponibles para este lugar.",
    air_service_unavailable: "El tiempo está disponible, pero no se pudo consultar la calidad del aire.",
    rain_advice: "Considera llevar protección para la lluvia.", dry_advice: "No se registra precipitación ahora. Consulta el pronóstico por horas antes de salir."
  }
};

let currentLanguage = "en";

export function setLanguage(language) {
  currentLanguage = dictionaries[language] ? language : "en";
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translated = translate(element.dataset.i18n);
    if (translated) element.textContent = translated;
  });
  const search = document.querySelector("#city-search");
  if (search) search.placeholder = translate("search_placeholder");
  const clear = document.querySelector("#clear-search");
  if (clear) clear.setAttribute("aria-label", translate("clear_search"));
  return currentLanguage;
}

export function translate(key) {
  return dictionaries[currentLanguage]?.[key] ?? dictionaries.en[key] ?? key;
}

export function getLanguage() {
  return currentLanguage;
}
