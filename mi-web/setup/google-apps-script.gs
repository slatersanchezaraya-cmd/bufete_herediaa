// INSTRUCCIONES:
// 1. Ir a https://script.google.com → Nuevo proyecto
// 2. Pegar este código completo
// 3. Implementar → Nueva implementación → Tipo: Aplicación web
//    - Ejecutar como: Yo (tu cuenta)
//    - Quién tiene acceso: Cualquier persona (anónimo)
// 4. Copiar la URL de implementación → pegarla en js/backend.js como GAS_URL

function doPost(e) {
  try {
    const data  = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Crear encabezados si la hoja está vacía
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Fecha', 'Nombre', 'Teléfono', 'Correo', 'Área', 'Contacto Preferido', 'Descripción']);
      sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
    }

    sheet.appendRow([
      new Date(),
      data.nombre            || '',
      data.telefono          || '',
      data.correo            || '',
      data.area              || '',
      data.contacto_preferido || '',
      data.descripcion       || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test desde el editor (Ejecutar → doGet) para verificar permisos
function doGet() {
  return ContentService.createTextOutput('Web app activa');
}
