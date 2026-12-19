import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

// Expose a small bridge for the plain-HTML application.
window.KwitansiNativeSave = {
  async save(filename, mimeType, base64) {
    if (!window.Capacitor || !window.Capacitor.isNativePlatform || !window.Capacitor.isNativePlatform()) {
      return { saved: false, reason: 'not-native' };
    }
    const result = await Filesystem.writeFile({
      path: filename,
      data: base64,
      directory: Directory.Cache,
      recursive: true
    });
    if (!result || !result.uri) throw new Error('File berhasil dibuat tetapi URI tidak tersedia');
    await Share.share({
      title: filename,
      text: 'Kwitansi JSN - ' + filename,
      url: result.uri,
      dialogTitle: 'Simpan atau bagikan ' + filename
    });
    return { saved: true, location: 'Menu Bagikan Android', uri: result.uri };
  }
};
