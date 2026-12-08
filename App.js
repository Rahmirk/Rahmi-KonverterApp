import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Daftar konversi. Mirip list of dict di Python.
// Untuk menambah konversi baru, cukup tambah satu baris di sini.
const KONVERSI = [
  { id: 'km-mil', label: '🚗 Km ke Mil', labelBalik: '🚗 Mil ke Km', satuanAsal: 'km', satuanHasil: 'mil', hitung: (x) => x * 0.621371, hitungBalik: (x) => x / 0.621371 },
  { id: 'kg-lb', label: '⚖️ Kg ke Pon', labelBalik: '⚖️ Pon ke Kg', satuanAsal: 'kg', satuanHasil: 'lb', hitung: (x) => x * 2.20462, hitungBalik: (x) => x / 2.20462 },
  { id: 'c-f', label: '🌡️ °C ke °F', labelBalik: '🌡️ °F ke °C', satuanAsal: '°C', satuanHasil: '°F', hitung: (x) => (x * 9) / 5 + 32, hitungBalik: (x) => ((x - 32) * 5) / 9 },
  { id: 'm-ft', label: '📏 Meter ke Kaki', labelBalik: '📏 Kaki ke Meter', satuanAsal: 'm', satuanHasil: 'ft', hitung: (x) => x * 3.28084, hitungBalik: (x) => x / 3.28084 },
  { id: 'l-gal', label: '🧃 Liter ke Galon', labelBalik: '🧃 Galon ke Liter', satuanAsal: 'L', satuanHasil: 'gal', hitung: (x) => x * 0.264172, hitungBalik: (x) => x / 0.264172 },
  { id: 'cm-in', label: '📐 Cm ke Inci', labelBalik: '📐 Inci ke Cm', satuanAsal: 'cm', satuanHasil: 'in', hitung: (x) => x / 2.54, hitungBalik: (x) => x * 2.54 },
  { id: 'g-oz', label: '🍪 Gram ke Ons', labelBalik: '🍪 Ons ke Gram', satuanAsal: 'g', satuanHasil: 'oz', hitung: (x) => x * 0.035274, hitungBalik: (x) => x / 0.035274 },
  { id: 'jam-menit', label: '⏰ Jam ke Menit', labelBalik: '⏰ Menit ke Jam', satuanAsal: 'jam', satuanHasil: 'menit', hitung: (x) => x * 60, hitungBalik: (x) => x / 60 },
];

// Komponen karakter kartun beruang kecil ("Momo") untuk mempercantik tampilan anak-anak.
function MaskotKartun({ pesan, status }) {
  const warnaWajah = status === 'error' ? '#FFD1DC' : '#FFD97D';
  return (
    <View style={styles.maskotRow}>
      <View style={styles.beruangWrap}>
        {/* Telinga beruang */}
        <View style={[styles.telinga, styles.telingaKiri, { backgroundColor: warnaWajah }]}>
          <View style={styles.telingaDalam} />
        </View>
        <View style={[styles.telinga, styles.telingaKanan, { backgroundColor: warnaWajah }]}>
          <View style={styles.telingaDalam} />
        </View>
        {/* Kepala beruang */}
        <View style={[styles.wajah, { backgroundColor: warnaWajah }]}>
          <View style={styles.mataBaris}>
            <View style={styles.mata}><View style={styles.kilauMata} /></View>
            <View style={styles.mata}><View style={styles.kilauMata} /></View>
          </View>
          <View style={styles.pipiBaris}>
            <View style={styles.pipi} />
            <View style={styles.hidung} />
            <View style={styles.pipi} />
          </View>
          <Text style={styles.mulut}>
            {status === 'error' ? '︵' : status === 'sukses' ? '◡' : '‿'}
          </Text>
        </View>
      </View>

      {/* Balon ucapan kartun */}
      <View style={[styles.balonUcapan, status === 'error' && styles.balonUcapanError]}>
        <Text style={styles.teksBalon}>{pesan}</Text>
      </View>
    </View>
  );
}

// Komponen = fungsi yang mengembalikan tampilan (JSX).
export default function App() {
  // useState: variabel yang kalau berubah, layar otomatis digambar ulang.
  const [angka, setAngka] = useState('');
  const [pilihan, setPilihan] = useState(KONVERSI[0]);
  const [dibalik, setDibalik] = useState(false);

  // Validasi input angka. Koma (format Indonesia) diganti titik.
  const teks = angka.trim();
  const teksTitik = teks.replace(',', '.');
  const formatAngka = /^-?(\d+(\.\d*)?|\.\d+)$/.test(teksTitik);
  const nilai = formatAngka ? Number(teksTitik) : NaN;
  const bukanAngka = teks !== '' && (!formatAngka || Number.isNaN(nilai));

  // Tentukan satuan & rumus berdasarkan arah konversi
  const satuanAsal = dibalik ? pilihan.satuanHasil : pilihan.satuanAsal;
  const satuanHasil = dibalik ? pilihan.satuanAsal : pilihan.satuanHasil;
  const fungsiHitung = dibalik ? pilihan.hitungBalik : pilihan.hitung;
  const hasil = !bukanAngka && teks !== '' && !isNaN(nilai) ? fungsiHitung(nilai).toFixed(2) : '';

  const statusMaskot = bukanAngka ? 'error' : hasil !== '' ? 'sukses' : 'normal';
  const pesanMaskot = bukanAngka
    ? 'Ups! Itu bukan angka lho, coba ketik angka ya!'
    : hasil !== ''
      ? 'Hore! Hasil konversinya sudah ketemu!'
      : 'Hai! Aku Momo 🐻 Ayo pilih konversi & ketik angka!';

  const pilihKonversi = (item) => {
    setPilihan(item);
    setDibalik(false);
  };

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.container}>
      <StatusBar style="dark" />

      {/* Hiasan latar kartun (awan & bintang pastel) */}
      <View style={styles.awanKiri} pointerEvents="none" />
      <View style={styles.awanKanan} pointerEvents="none" />
      <Text style={styles.bintangDekor1} pointerEvents="none">✨</Text>
      <Text style={styles.bintangDekor2} pointerEvents="none">🌈</Text>

      <Text style={styles.judul}>🎨 Konverter Ceria!</Text>
      <MaskotKartun pesan={pesanMaskot} status={statusMaskot} />

      {/* Tombol pilihan konversi */}
      <Text style={styles.subJudul}>🧩 Pilih Jenis Konversi:</Text>
      <View style={styles.baris}>
        {KONVERSI.map((item) => {
          const aktif = pilihan.id === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.tombol, aktif && styles.tombolAktif]}
              onPress={() => pilihKonversi(item)}
              activeOpacity={0.8}
            >
              <Text style={[styles.teksTombol, aktif && styles.teksTombolAktif]}>
                {aktif && dibalik ? item.labelBalik : item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Tombol Tukar Arah */}
      <View style={styles.arahBox}>
        <View style={styles.badgeArah}>
          <Text style={styles.teksArah}>
            {satuanAsal} ➔ {satuanHasil}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.tombolTukar}
          onPress={() => setDibalik((prev) => !prev)}
          activeOpacity={0.8}
        >
          <Text style={styles.teksTukar}>🔄 Tukar Arah</Text>
        </TouchableOpacity>
      </View>

      {/* Input angka */}
      <View style={[styles.kartuInput, bukanAngka && styles.kartuInputError]}>
        <Text style={styles.label}>✏️ Masukkan angka ({satuanAsal})</Text>
        <TextInput
          style={[styles.input, bukanAngka && styles.inputError]}
          value={angka}
          onChangeText={setAngka}
          keyboardType="numeric"
          placeholder="Contoh: 10"
          placeholderTextColor="#B8A9C9"
        />

        {/* Pesan peringatan jika input bukan angka */}
        {bukanAngka && (
          <View style={styles.kotakPeringatan}>
            <Text style={styles.teksPeringatan}>
              ⚠️ Peringatan: "{angka}" bukan angka yang valid! Masukkan angka saja ya (contoh: 10 atau 2,5).
            </Text>
          </View>
        )}
      </View>

      {/* Hasil */}
      <View style={styles.kotakHasil}>
        <Text style={styles.labelHasil}>🌟 Hasil Konversi</Text>
        <Text style={styles.hasil}>
          {hasil === '' ? '🤔 ...' : `${hasil} ${satuanHasil}`}
        </Text>
      </View>

      <TouchableOpacity style={styles.tombolReset} onPress={() => setAngka('')} activeOpacity={0.8}>
        <Text style={styles.teksReset}>🧹 Hapus Angka</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// StyleSheet = pengganti CSS. Penataan memakai flexbox.
const styles = StyleSheet.create({
  layar: { flex: 1, backgroundColor: '#FFF6E9' },
  container: { padding: 20, paddingTop: 56, paddingBottom: 40 },
  awanKiri: {
    position: 'absolute',
    top: -30,
    left: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#DFF4FF',
  },
  awanKanan: {
    position: 'absolute',
    top: 30,
    right: -40,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFE4F0',
  },
  bintangDekor1: { position: 'absolute', top: 52, right: 24, fontSize: 26 },
  bintangDekor2: { position: 'absolute', top: 96, right: 56, fontSize: 22 },
  judul: {
    fontSize: 30,
    fontWeight: '900',
    marginBottom: 14,
    color: '#FF5C8A',
    letterSpacing: 0.5,
  },
  maskotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    gap: 12,
  },
  beruangWrap: { width: 68, height: 68, justifyContent: 'center', alignItems: 'center' },
  telinga: {
    position: 'absolute',
    top: 2,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2.5,
    borderColor: '#5C3D2E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  telingaKiri: { left: 4 },
  telingaKanan: { right: 4 },
  telingaDalam: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#FF9EBB' },
  wajah: {
    width: 56,
    height: 52,
    borderRadius: 28,
    borderWidth: 2.5,
    borderColor: '#5C3D2E',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  mataBaris: { flexDirection: 'row', gap: 14, marginTop: 4 },
  mata: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3D2B1F',
    alignItems: 'flex-end',
    padding: 1.5,
  },
  kilauMata: { width: 2.5, height: 2.5, borderRadius: 1.5, backgroundColor: '#FFFFFF' },
  pipiBaris: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  pipi: { width: 9, height: 6, borderRadius: 4, backgroundColor: '#FF8FAB' },
  hidung: { width: 8, height: 6, borderRadius: 4, backgroundColor: '#5C3D2E' },
  mulut: { fontSize: 12, fontWeight: '900', color: '#5C3D2E', lineHeight: 13 },
  balonUcapan: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 2.5,
    borderColor: '#7BDFF2',
    borderBottomWidth: 5,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  balonUcapanError: { borderColor: '#FF5964', backgroundColor: '#FFF0F3' },
  teksBalon: { fontSize: 14, fontWeight: '700', color: '#4A3F55' },
  subJudul: { fontSize: 16, fontWeight: '800', color: '#5E548E', marginBottom: 10 },
  baris: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  tombol: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 2.5,
    borderColor: '#B8E0D2',
    borderBottomWidth: 5,
  },
  tombolAktif: { backgroundColor: '#FF6B9D', borderColor: '#D63F74' },
  teksTombol: { color: '#4A3F55', fontSize: 14, fontWeight: '800' },
  teksTombolAktif: { color: '#FFFFFF' },
  arahBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 10,
  },
  badgeArah: {
    flex: 1,
    backgroundColor: '#E0F7FA',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#7BDFF2',
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  teksArah: { fontSize: 16, fontWeight: '900', color: '#1E6091' },
  tombolTukar: {
    backgroundColor: '#FFD166',
    borderRadius: 18,
    borderWidth: 2.5,
    borderColor: '#F4A261',
    borderBottomWidth: 5,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  teksTukar: { fontSize: 15, fontWeight: '900', color: '#5C3D2E' },
  kartuInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 2.5,
    borderColor: '#C8B6FF',
    borderBottomWidth: 6,
    padding: 16,
    marginBottom: 18,
  },
  kartuInputError: { borderColor: '#FF5964' },
  label: { fontSize: 16, fontWeight: '800', color: '#5E548E', marginBottom: 8 },
  input: {
    borderWidth: 2,
    borderColor: '#E2D4FF',
    borderRadius: 16,
    backgroundColor: '#FAF7FF',
    padding: 14,
    fontSize: 22,
    fontWeight: '800',
    color: '#3D2C8D',
  },
  inputError: { borderColor: '#FF5964', backgroundColor: '#FFF5F6', color: '#C9184A' },
  kotakPeringatan: {
    marginTop: 10,
    backgroundColor: '#FFE5EC',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#FF5964',
    padding: 10,
  },
  teksPeringatan: { fontSize: 14, fontWeight: '800', color: '#B51741' },
  kotakHasil: {
    backgroundColor: '#D8F8E1',
    borderRadius: 24,
    borderWidth: 2.5,
    borderColor: '#52B788',
    borderBottomWidth: 6,
    padding: 20,
    marginBottom: 18,
  },
  labelHasil: { fontSize: 16, fontWeight: '800', color: '#1B4332', marginBottom: 6 },
  hasil: { fontSize: 34, fontWeight: '900', color: '#1B4332' },
  tombolReset: {
    alignSelf: 'center',
    backgroundColor: '#FF8FAB',
    borderRadius: 20,
    borderWidth: 2.5,
    borderColor: '#FB6F92',
    borderBottomWidth: 5,
    paddingVertical: 12,
    paddingHorizontal: 26,
  },
  teksReset: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
});
