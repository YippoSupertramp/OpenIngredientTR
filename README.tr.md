# OpenIngredientTR

Türkçe ambalaj metinlerinden içindekiler listesini, bazı uyarı cümlelerini ve E kodu olabilecek ifadeleri ayırır. Görüntüden yazı okumaz. Önceden çıkarılmış metni cihaz üzerinde işler. Ağ bağlantısı, API anahtarı veya ek paket gerektirmez.

Node.js 20 veya üzeriyle proje dizininde `node --test` çalıştırın. Aşağıdaki örneği aynı dizinde bir .mjs dosyasına kaydedebilirsiniz.

```js
import { parseLabel } from './index.js';
const etiket = parseLabel('İçindekiler: Su, sos (tuz, E-330), %2,5 yağ');
console.log(etiket.items); // ['Su', 'sos (tuz, E-330)', '%2,5 yağ']
console.log(etiket.codeCandidates); // ['E330']
```

Başlıksız bir listeyi bilerek veriyorsanız ikinci parametreye `{allowUnheaded:true}` yazın. Varsayılan ayarda başlık bulunamazsa liste boş döner. En çok 100.000 UTF-16 birimi kabul edilir.

- text alanı boşlukları düzenlenmiş içindekiler metnini taşır.
- items alanında parantez içleri ve ondalık virgüller korunur.
- advisory alanı tanınan uyarı bölümünü saklar.
- warnings alanı eksik başlık, boş bölüm veya uyumsuz parantezleri bildirir.

Hatalı okunan başlıklar ve çok dilli ambalajlar eksik sonuç verebilir. Boş uyarı alanı ürünün alerjen içermediği anlamına gelmez. Kodların geçerliliğini ve ürün güvenliğini değerlendirmez. Özgün etiketi kontrol edin.
