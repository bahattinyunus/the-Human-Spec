# Network Protocols: Social Engineering (Manipülasyon ve İkna)

## Exploit Types

### 1. Reciprocity (Input/Output Balance)
- **Vulnerability**: Bir sistem başka birine veri/iyilik verdiğinde, alıcı sistem otomatik olarak borçlu (`indebted`) durumuna düşer ve bu durumu dengelemek için bir geri ödeme komutu üretir.

### 2. Commitment & Consistency (State Persistence)
- **Vulnerability**: Bir sistem bir kez "Evet" (onay) sinyali gönderdiğinde, imaj tutarlılığını korumak için sonraki aşamalarda da benzer sinyaller gönderme eğilimindedir. (Küçük adımlarla sızma).

### 3. Social Proof (Distributed Consensus)
- **Vulnerability**: Bir sistemin doğrulayamadığı bir veriyi, ağdaki diğer sistemlerin çoğunluğuna bakarak "doğru" kabul etmesi. (Grup baskısı).

### 4. Liking (Security Handshake Bypass)
- **Vulnerability**: Benzerlik veya fiziksel çekicilik sinyalleri, sistemin güvenlik filtrelerini geçici olarak devre dışı bırakır. Güvenilir nod olarak işaretlenme olasılığını artırır.

### 5. Authority (Root Access Simulation)
- **Vulnerability**: Unvan, kıyafet veya aksesuarlar aracılığıyla "Yetkili" olarak tanımlanmış bir nodun komutlarını, kritik filtrelerden geçirmeden çalıştırma eğilimi.

### 6. Scarcity (Resource Limitation Panic)
- **Vulnerability**: Bir verinin veya kaynağın azaldığı sinyali, sistemin mantık katmanını (PFC) devre dışı bırakarak hızlı ve düşünülmemiş aksiyon almasına neden olur.

## Defense Logic (Firewall Protocols)

1.  **Delay Loop:** Karar vermeden önce bekleme süresi ekleyerek (10 saniye kuralı) duygu tabanlı exploitleri engelleme.
2.  **Logic Override:** "Bu nodun bana neden bu veriyi verdiğini" sorgulayan arka plan süreçlerini aktif tutma.
3.  **Boundary Settings:** Sistemin kritik kaynaklarına erişim izinlerini (Hayır diyebilme kapasitesi) düzenli olarak update etme.
