import React, { useEffect, useRef } from 'react';

const OnlyOfficeViewer = ({ fileUrl, fileName }) => {
  const editorRef = useRef(null);
  const editorInstance = useRef(null);

  useEffect(() => {
    // Проверяем, загружен ли API (глобальная переменная DocsAPI)
    if (!window.DocsAPI) {
      console.error('DocsAPI не загружен. Проверьте подключение api.js');
      return;
    }

    if (editorRef.current && fileUrl) {
      // Уникальный ключ для сессии редактирования. 
      // Для просмотра можно сгенерировать случайный или использовать timestamp.
      const key = `view_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;

      const config = {
        document: {
          fileType: 'xlsx',
          key: key,
          title: fileName || 'document.xlsx',
          url: fileUrl, // Прямая ссылка на скачивание файла
          permissions: {
            edit: false, // Запретить редактирование, если нужно только просмотр
            download: true,
            print: true,
          },
        },
        documentType: 'cell', // Тип документа: 'cell' для таблиц
        editorConfig: {
          mode: 'view', // Режим просмотра (или 'edit' для редактирования)
          lang: 'ru',
          customization: {
            compactHeader: true,
            toolbarNoTabs: true,
          },
        },
        width: '100%',
        height: '100%',
        events: {
          onAppReady: () => console.log('OnlyOffice готов'),
          onError: (event) => console.error('Ошибка OnlyOffice:', event),
        },
      };

      // Уничтожаем предыдущий экземпляр, если он был
      if (editorInstance.current) {
        editorInstance.current.destroyEditor();
      }

      // Создаем редактор
      editorInstance.current = new window.DocsAPI.DocEditor(editorRef.current.id, config);
    }

    // Очистка при размонтировании компонента
    return () => {
      if (editorInstance.current) {
        editorInstance.current.destroyEditor();
        editorInstance.current = null;
      }
    };
  }, [fileUrl, fileName]);

  if (!fileUrl) return null;

  // Уникальный ID для контейнера
  const containerId = 'onlyoffice-editor-container';

  return (
    <div style={{ width: '100%', height: '80vh', border: '1px solid #ccc' }}>
      <div id={containerId} ref={editorRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
};

export default OnlyOfficeViewer;