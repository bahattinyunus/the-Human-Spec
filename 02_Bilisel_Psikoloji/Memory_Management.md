# Core Engine: Memory Management (Bellek Yönetimi)

## Memory Hierarchy

### 1. Working Memory (RAM - L1 Cache)
- **Capacity**: Sınırlı (Miller Kanunu: 7 ± 2 birim).
- **Latency**: Çok düşük (ms bazında erişim).
- **Maintenance**: Verinin taze tutulması için sürekli "Chunking" (Veri Gruplama) ve "Rehearsal" (Tekrar) yapılması gerekir.

### 2. Long-Term Memory (Cold Storage / HDD)
- **Capacity**: Teorik olarak petabyte seviyesinde.
- **Retrieval**: Bilgi doğrudan okunmaz; parçalardan yeniden inşa (reconstruction) edilir.
- **Structure**:
    - **Declarative (Database):** Semantik (Olgular) ve Epizodik (Olaylar) tabloları.
    - **Procedural (Hard-coded Scripts):** Kas hafızası ve motor beceriler.

## Memory Protocols

### 1. Data Compression (Encoding)
Zihin, gelen ham veriyi anlamlı şemalar (Schemas) kullanarak sıkıştırır. Anlamlandırılmayan veri, "unstructured data" olarak kaybolmaya mahkumdur.

### 2. Garbage Collection (Forgetting)
İşe yaramayan, düşük öncelikli veya uzun süre erişilmeyen veriler "LTP" (Long-term Potentiation) zayıflaması yoluyla silinir. Bu, sistemin aşırı yüklenmesini önleyen hayati bir temizlik sürecidir.

### 3. Flashbulb Memories (Critical System Logs)
Duygusal yükü çok yüksek olan olaylar (Travmalar, büyük sevinçler), amigdala onayıyla sistemde "Read-Only" ve yüksek çözünürlüklü olarak saklanır. 

## Data Corruption
Bellekten veri çağırma işlemi bir "Read-Only" işlemi değildir; her çağrım verinin üzerine yazılmasına (Re-consolidation) neden olur. Bu durum, anıların zaman içinde "Hallucination" (Yanılsama) içermesine yol açabilir.
