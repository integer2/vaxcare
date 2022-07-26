export const validasiForm = {
  id_peserta: {
    required: setRequired('ID Peserta'),
    pattern: {
      message: 'ID Peserta tidak valid, gunakan nomor KTP/KK',
      value: /^[0-9]{16}$/,
    }
  },
  password: {
    required: setRequired("Password"),
    minLength: setMinLength("Password", 8),
    maxLength: setMaxLength("Password", 16),
  },
  nama_lengkap: {
    required: setRequired("Nama Lengkap"),
    maxLength: setMaxLength("Nama Lengkap", 55),
  },
  tanggal_lahir: {
    required: setRequired("Tanggal Lahir"),
  },
  jenis_kelamin: {
    required: {
      message: "Pilih jenis kelamin!",
      value: true,
    },
  },
  no_telp: {
    required: setRequired("Nomor Telepn"),
    pattern: {
      message: "Nomor Telepon tidak valid, contoh: 081234xxxxx",
      value: /^[0-9]{10,16}$/,
    },
    maxLength: setMaxLength("Nomor Telepn", 16),
    minLength: {
      message: "Nomor Telepon tidak valid",
      value: 10,
    }
  },
  alamat: {
    required: setRequired("Alamat"),
  }
};

export function setRequired(label) {
  return ({
    message: `${label} tidak boleh kosong`,
    value: true,
  });
}

export function setMinLength(label, value) {
  return ({
    message: `${label} minimal ${value} karakter`,
    value: value,
  });
}

export function setMaxLength(label, value) {
  return ({
    message: `${label} maksimal ${value} karakter`,
    value: value,
  });
}