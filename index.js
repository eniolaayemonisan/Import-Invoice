function browseFile() {
    const inputFile = document.getElementById('input-file');
    const dropzone = document.querySelector('.doc-upload');

    inputFile.addEventListener('change', (event) => {
        const selectedFile = event.target.files[0];

        localStorage.setItem('fileName', selectedFile.name);
        localStorage.setItem('fileSize', selectedFile.size);

        console.log("CHANGE EVENT FIRED");
        console.log("Selected file:", selectedFile);

        const reader = new FileReader();

        reader.addEventListener('load', (event) => {
            const fileContent = event.target.result;
            console.log("CSV has been read:", fileContent);

            const rows = fileContent
                .split('\n')
                .filter(row => row.trim() !== '');

            if (rows.length <= 1) {
            window.location.href = 'empty-file.html';
            return;
        }

        const headers = rows[0].split(',');

        const requiredHeaders = [
            'Date Created',
            'Invoice Title',
            'Amount',
            'Client',
            'Due Date',
            'Balance due',
            'Status'
        ];

        const hasCorrectHeaders = requiredHeaders.every(header =>
            headers.includes(header)
        );

        if (!hasCorrectHeaders) {
            window.location.href = 'unsupported.html';
            return;
        }

        console.log("Rows:", rows);

            console.log("Rows:", rows);

            const data = rows.map(row => row.split(','));

            console.log("data:", data);

            localStorage.setItem('csvData', JSON.stringify(data));
            window.location.href = 'uploading.html';
        });

        reader.readAsText(selectedFile);
    });


    dropzone.addEventListener('dragover', (event) => {
        event.preventDefault();
        console.log("File is being dragged over the dropzone");
    });


    dropzone.addEventListener('drop', (event) => {
        event.preventDefault();

        const droppedFile = event.dataTransfer.files[0];

        localStorage.setItem('fileName', droppedFile.name);
        localStorage.setItem('fileSize', droppedFile.size);

        console.log("File was dropped:", droppedFile);

        const reader = new FileReader();

        reader.addEventListener('load', (event) => {
            const fileContent = event.target.result;
            console.log("CSV has been read:", fileContent);

            const rows = fileContent
                .split('\n')
                .filter(row => row.trim() !== '');

            if (rows.length <= 1) {
                window.location.href = 'empty-file.html';
                return;
            }

            console.log("Rows:", rows);

            const data = rows.map(row => row.split(','));

            console.log("data:", data);

            localStorage.setItem('csvData', JSON.stringify(data));
            window.location.href = 'uploading.html';
        });

        reader.readAsText(droppedFile);
    });
}

browseFile();