# Landing Page UI Testing Guide

## Tổng Quan

File `landingPageUITestData.json` chứa toàn bộ dữ liệu cần thiết để test UI của Landing Page.

Method `verifyLandingPageUIElements()` trong class `LandingPage` được thiết kế để:
1. Nhận vào object data chứa các trường dữ liệu cần kiểm tra
2. Sử dụng **switch case** để gán locator cho từng element
3. Kiểm tra visibility và so sánh text content theo dữ liệu cung cấp

---

## Cấu Trúc File JSON

```json
{
  "sectionName": {
    "elementKey": {
      "elementType": "button|text|heading|etc",
      "shouldBeVisible": true|false,
      "expectedText": "Text cần so sánh (tuỳ chọn)",
      "altText": "Alt text cho images (tuỳ chọn)"
    }
  }
}
```

### Chi Tiết Các Thuộc Tính

| Thuộc Tính | Kiểu | Bắt Buộc | Mô Tả |
|-----------|-----|---------|-------|
| `elementType` | string | ✓ | Loại element (button, text, heading, image, input, etc) |
| `shouldBeVisible` | boolean | ✓ | Element có nên hiển thị không |
| `expectedText` | string | ✗ | Text dự kiến (dùng để so sánh) |
| `altText` | string | ✗ | Alt text cho images |
| `placeholder` | string | ✗ | Placeholder text cho inputs |

---

## Cách Sử Dụng Method `verifyLandingPageUIElements()`

### Bước 1: Import data JSON
```typescript
import { loadJsonData } from '../../utils/data.util.js';

const landingPageUIData = loadJsonData('./test-data/landingPageUITestData.json');
```

### Bước 2: Gọi method trong test
```typescript
await test.step('Step X: Verify Landing Page UI', async () => {
  await landingPage.verifyLandingPageUIElements(landingPageUIData);
});
```

---

## Ví Dụ Test Case

```typescript
test('Verify Landing Page UI Elements on Load', async ({ landingPage }) => {
  // Navigate to landing page
  await landingPage.navigateToLandingPage(url);

  // Load UI test data
  const uiData = loadJsonData('./test-data/landingPageUITestData.json');

  // Verify all UI elements
  await landingPage.verifyLandingPageUIElements(uiData);
});
```

---

## Quy Trình Switch Case

Method sử dụng pattern `section.elementKey` để match trong switch case:

```
"headerSection.globalHeader" → this.headerLocators.globalHeader
"heroSection.heading" → this.heroSectionLocators.heading
"dynamicEntryForm.vinInput" → this.dynamicInputLocators.vin
"stepByStepSection.step1Title" → this.stepByStepLocators.Step1Title
... etc
```

---

## Các Section Được Hỗ Trợ

1. **headerSection** - Phần header (logo, title)
2. **heroSection** - Hero section (heading, subheading)
3. **dealerInfoSection** - Thông tin dealer
4. **dynamicEntryForm** - Form nhập dữ liệu động (VIN, License Plate, Make/Model)
5. **whereIsVinModal** - Modal "Where is my VIN?"
6. **haveExistingOfferSection** - Section cho existing offers
7. **whyEnterVinSection** - Section "Why Enter My VIN"
8. **legalDisclaimerSection** - Legal disclaimer
9. **stepByStepSection** - Step by step section
10. **faqSection** - FAQ section
11. **footerSection** - Footer
12. **errorMessages** - Các lỗi validation

---

## Chi Tiết Verification Logic

### Visibility Check
```typescript
if (elementData.shouldBeVisible) {
  await this.verifyVisible(locator, message);  // Verify element IS visible
} else {
  await this.verifyNotVisible(locator, message);  // Verify element is NOT visible
}
```

### Text Comparison
```typescript
if (elementData.expectedText) {
  // So sánh text (case-insensitive, partial match)
  const actualText = await locator.textContent();
  if (!actualText.toLowerCase().includes(expectedText.toLowerCase())) {
    throw new Error(`Text mismatch...`);
  }
}
```

---

## Ví Dụ Custom Test Data

Nếu muốn test subset của elements, bạn có thể tạo object custom:

```typescript
const customData = {
  "headerSection": {
    "globalHeader": {
      "elementType": "header",
      "shouldBeVisible": true
    },
    "kbbLogo": {
      "elementType": "image",
      "shouldBeVisible": true,
      "altText": "Kelley Blue Book"
    }
  },
  "heroSection": {
    "heading": {
      "elementType": "heading",
      "shouldBeVisible": true,
      "expectedText": "Kelley Blue Book Instant Cash Offer"
    }
  }
};

await landingPage.verifyLandingPageUIElements(customData);
```

---

## Notes quan trọng

1. ✓ Supported: Visibility checks và Text comparison (case-insensitive)
2. ✗ Không support: Image pixel checking, CSS property checking
3. ✓ Text matching: Partial match (case-insensitive)
4. ✓ Elements không visible sẽ skip text check

---

## Troubleshooting

### Error: "Unknown element"
- Kiểm tra key name trong JSON có match với switch case không
- Format phải là `sectionName.elementKey`

### Error: "Text mismatch"
- Kiểm tra expectedText có chính xác không
- Chú ý spacing và dấu gạch ngang

### Element not visible
- Kiểm tra shouldBeVisible flag
- Verify locator selector is correct

