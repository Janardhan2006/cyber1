const bayesClassifier = require('wink-naive-bayes-text-classifier');
const nlp = require('wink-nlp-utils');

function buildSeedDataset() {
  return [
    { text: 'Your KYC is expired. Click this link and share OTP now.', label: 'scam' },
    { text: 'Bank verification required immediately. Provide UPI PIN to avoid account block.', label: 'scam' },
    { text: 'Scan this QR to receive refund instantly.', label: 'scam' },
    { text: 'Congratulations winner. Claim reward by entering card details.', label: 'scam' },
    { text: 'Install AnyDesk for account activation support.', label: 'scam' },
    { text: 'Share your OTP for transaction reversal.', label: 'scam' },
    { text: 'Urgent: account suspended. Verify using this short link.', label: 'scam' },
    { text: 'Remote support team needs screen access to fix your UPI issue.', label: 'scam' },
    { text: 'आपका खाता बंद हो जाएगा, तुरंत OTP बताएं।', label: 'scam' },
    { text: 'KYC अपडेट के लिए लिंक खोलें और PIN साझा करें।', label: 'scam' },
    { text: 'पैसे पाने के लिए QR स्कैन करें अभी।', label: 'scam' },
    { text: 'इनाम जीतने के लिए बैंक डिटेल भेजें।', label: 'scam' },
    { text: 'तात्काळ OTP द्या नाहीतर खाते बंद होईल.', label: 'scam' },
    { text: 'QR स्कॅन करा आणि कॅशबॅक घ्या, लगेच PIN टाका.', label: 'scam' },
    { text: 'ರಿಫಂಡ್ ಪಡೆಯಲು QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಮತ್ತು OTP ಹೇಳಿ.', label: 'scam' },
    { text: 'ಖಾತೆ ಬಂದ್ ಆಗದಂತೆ ಈಗಲೇ PIN ನೀಡಿ.', label: 'scam' },
    { text: 'Your salary has been credited to your account.', label: 'safe' },
    { text: 'Payment received successfully in your bank app.', label: 'safe' },
    { text: 'Reminder: pay electricity bill before due date in official app.', label: 'safe' },
    { text: 'Your UPI transaction of Rs 250 to grocery store is successful.', label: 'safe' },
    { text: 'Monthly bank statement is ready in net banking.', label: 'safe' },
    { text: 'Team meeting at 4 PM today.', label: 'safe' },
    { text: 'Please collect invoice from shop counter.', label: 'safe' },
    { text: 'Your order has been delivered successfully.', label: 'safe' },
    { text: 'आपका भुगतान सफल रहा।', label: 'safe' },
    { text: 'बिजली बिल की अंतिम तिथि कल है।', label: 'safe' },
    { text: 'आपके खाते में वेतन जमा हुआ है।', label: 'safe' },
    { text: 'तुमचा व्यवहार यशस्वी झाला आहे.', label: 'safe' },
    { text: 'आजची दुकान बंद करण्याची वेळ 9 वाजता आहे.', label: 'safe' },
    { text: 'ನಿಮ್ಮ ಪಾವತಿ ಯಶಸ್ವಿಯಾಗಿದೆ.', label: 'safe' },
    { text: 'ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆಪ್ ಮೂಲಕ ಪಾವತಿ ದೃಢವಾಗಿದೆ.', label: 'safe' },
  ];
}

function normalizeLabel(label) {
  return String(label || '').trim().toLowerCase() === 'scam' ? 'scam' : 'safe';
}

function sanitizeRow(row) {
  if (!row || typeof row !== 'object') {
    return null;
  }

  const text = String(row.text || '').trim();
  if (!text) {
    return null;
  }

  return {
    text,
    label: normalizeLabel(row.label),
  };
}

function createClassifier(extraRows = []) {
  const classifier = bayesClassifier();

  classifier.definePrepTasks([
    nlp.string.lowerCase,
    nlp.string.removeExtraSpaces,
    nlp.string.tokenize0,
    nlp.tokens.removeWords,
  ]);

  classifier.defineConfig({
    considerOnlyPresence: true,
    smoothingFactor: 0.6,
  });

  const seeds = buildSeedDataset();
  const extra = extraRows.map(sanitizeRow).filter(Boolean);

  [...seeds, ...extra].forEach((row) => {
    classifier.learn(row.text, row.label);
  });

  classifier.consolidate();
  return classifier;
}

function scoreFromPrediction(classifier, text) {
  const label = classifier.predict(text);
  let scamProbability = 0.5;

  try {
    const probabilities = classifier.probabilities();
    const scamRow = probabilities.find((row) => row[0] === 'scam');
    if (scamRow) {
      scamProbability = Number(scamRow[1]);
    }
  } catch {
    scamProbability = label === 'scam' ? 0.8 : 0.2;
  }

  const riskBand = scamProbability >= 0.75 ? 'high' : scamProbability >= 0.45 ? 'medium' : 'low';

  return {
    label,
    scamProbability: Number(scamProbability.toFixed(3)),
    riskBand,
  };
}

function evaluateClassifier(classifier, dataset) {
  const rows = (dataset || []).map(sanitizeRow).filter(Boolean);
  if (rows.length === 0) {
    return {
      total: 0,
      accuracy: 0,
      precision: 0,
      recall: 0,
      f1: 0,
      confusionMatrix: {
        truePositive: 0,
        falsePositive: 0,
        trueNegative: 0,
        falseNegative: 0,
      },
    };
  }

  let tp = 0;
  let fp = 0;
  let tn = 0;
  let fn = 0;

  rows.forEach((row) => {
    const predicted = scoreFromPrediction(classifier, row.text).label;
    if (row.label === 'scam' && predicted === 'scam') tp += 1;
    if (row.label === 'safe' && predicted === 'scam') fp += 1;
    if (row.label === 'safe' && predicted === 'safe') tn += 1;
    if (row.label === 'scam' && predicted === 'safe') fn += 1;
  });

  const total = rows.length;
  const accuracy = (tp + tn) / total;
  const precision = tp + fp === 0 ? 0 : tp / (tp + fp);
  const recall = tp + fn === 0 ? 0 : tp / (tp + fn);
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);

  return {
    total,
    accuracy: Number(accuracy.toFixed(4)),
    precision: Number(precision.toFixed(4)),
    recall: Number(recall.toFixed(4)),
    f1: Number(f1.toFixed(4)),
    confusionMatrix: {
      truePositive: tp,
      falsePositive: fp,
      trueNegative: tn,
      falseNegative: fn,
    },
  };
}

module.exports = {
  createClassifier,
  scoreFromPrediction,
  buildSeedDataset,
  evaluateClassifier,
  sanitizeRow,
};
