# Windowkind

## Ελληνικά

Το Windowkind προτείνει σε ποιο δωμάτιο και ποια ώρα ταιριάζει καλύτερα μια δραστηριότητα, με βάση το φως και την ησυχία του σπιτιού. Διάλεξε ανάμεσα σε διάβασμα, συγκέντρωση, βιντεοκλήση ή χαλάρωση, όρισε όση διάρκεια χρειάζεσαι και αναζήτησε ελεύθερο χρόνο οποιαδήποτε ώρα του 24ώρου.

### Τι νέο υπάρχει στο V2

- Σύντομη εισαγωγή για νέους χρήστες και επεξήγηση των ενδεικτικών βαθμολογιών.
- Επιλογή ημέρας για τις επόμενες επτά ημέρες, χρονικού διαστήματος όλο το 24ωρο ανά 30 λεπτά και διάρκειας 15–240 λεπτών ανά 15 λεπτά.
- Checkbox για να συμπεριλάβεις ή να εξαιρέσεις δωμάτιο από τις προτάσεις.
- Χρονόμετρο συνεδρίας με ένδειξη προόδου και αξιολόγηση μετά την ολοκλήρωση.
- Πρόσφατες συνεδρίες και αξιολογήσεις στο My moments.

Δες το [report των πέντε αξιολογήσεων και τις αποφάσεις V2](V2_FEEDBACK.md).

### Δοκίμασε το mockup

Άνοιξε το index.html σε σύγχρονο browser ή εκτέλεσε node serve.mjs και επισκέψου το http://127.0.0.1:4173. Διάλεξε δραστηριότητα, διάρκεια, ημέρα και ώρες διαθεσιμότητας. Οι ώρες καλύπτουν όλο το 24ωρο ανά 30 λεπτά, ενώ το Until προσφέρει μόνο ώρες μετά το Free from. Η διάρκεια είναι από 15 έως 240 λεπτά ανά 15 λεπτά. Άνοιξε μια πρόταση για να δεις γιατί ταιριάζει, ξεκίνα χρονόμετρο ή αποθήκευσέ τη για αργότερα. Στο My moments μπορείς να αφήσεις αξιολόγηση. Στο My rooms πρόσθεσε δωμάτιο, άλλαξε τη διαθεσιμότητά του με checkbox ή καταχώρησε το φως και τον θόρυβο.

Για να δεις το [V1 και V2 δίπλα δίπλα με τις αλλαγές τονισμένες](compare.html).

Οι ώρες και οι βαθμολογίες είναι ενδεικτικά δεδομένα. Δεν υπάρχει εκπαιδευμένο μοντέλο, ζωντανά δεδομένα ή backend. Οι αλλαγές αποθηκεύονται τοπικά στον browser.

### Σχέδιο AI για το εξάμηνο

Πρόβλεψη άνεσης φωτισμού και ησυχίας ανά δωμάτιο και χρονική ζώνη με βάση την ώρα, την εποχή και εθελοντικές παρατηρήσεις. Κατάταξη συνδυασμών δωματίου και ώρας για την επιλεγμένη δραστηριότητα, με επεξήγηση και βαθμολογία αβεβαιότητας. Αρχικά συνθετικά δεδομένα, έπειτα δεδομένα με συναίνεση. Αξιολόγηση με χρονολογικό διαχωρισμό, σφάλμα πρόβλεψης, βαθμονόμηση και αξιολογήσεις άνεσης.

## English

Windowkind recommends a room and time for an activity based on the changing light and quiet in your home. Choose reading, focused work, a video call or unwinding, select a duration and free time window, then compare suggestions across the next seven days.

### Try the mockup

Open index.html in a modern browser, or run node serve.mjs and visit http://127.0.0.1:4173. Choose an activity, duration, day and free time window. Open a suggestion to see why it fits, start a timed session or save it. Mark a room unavailable or log its light and noise in My rooms.

Times and scores are illustrative. There is no trained model, live data or backend. Changes are saved locally in the browser.

### Semester AI plan

Predict light comfort and quiet by room and time slot from time of day, season and voluntary observations. Rank room and time combinations for each activity, with explanations and uncertainty scores. Start with synthetic data, then collect observations with consent. Evaluate using chronological splits, prediction error, calibration and comfort ratings.

Related tools include [Sun Seeker](https://play.google.com/store/apps/details?id=com.ajnaware.sunseeker), [Sun Surveyor](https://play.google.com/store/apps/details?id=com.ratana.sunsurveyor) and [Sunnook](https://sunnook.app/). Windowkind focuses on recommending a room and time for everyday home activities.
