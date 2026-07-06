const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid'); // For generating GUIDs

// Define the folder path. Modify this if needed.
const folderPath = '/Users/wlminus/Downloads/upload'; // IMPORTANT: Change this to the actual path!

// Function to get file creation time (cross-platform).
const getFileCreationTime = (filePath) => {
    try {
        // Use birthtime on Unix-like systems (including macOS).
        const stats = fs.statSync(filePath);
        return stats.birthtimeMs;
    } catch (error) {
        // Fallback:
        console.error(`Error getting creation time for ${filePath}: ${error.message}`);
        return null; // Handle the error as appropriate for your needs.
    }
};

// Function to rename a file.  Wrapped in a Promise for async/await.
const renameFile = (oldPath, newPath) => {
    return new Promise((resolve, reject) => {
        fs.rename(oldPath, newPath, (err) => {
            if (err) {
                reject(err);
            } else {
                resolve();
            }
        });
    });
};

(async () => {
    // Check if the folder exists.
    if (!fs.existsSync(folderPath)) {
        console.error(`Error: Folder '${folderPath}' not found.`);
        process.exit(1);
    }

    try {
        // Read the files in the folder.
        const files = fs.readdirSync(folderPath);

        // Array to store file information with creation times.
        const filesWithCreationTimes = [];

        // Get creation times and store file info.
        for (const file of files) {
            const filePath = path.join(folderPath, file);
            const creationTime = getFileCreationTime(filePath);
            if (creationTime !== null) { // Only include files where we successfully got the creation time.
                filesWithCreationTimes.push({
                    name: file,
                    path: filePath,
                    creationTime: creationTime,
                });
            } else {
                console.warn(`Skipping file: ${filePath} (could not get creation time)`);
                //  Don't add it to the array, so it's effectively skipped.
            }
        }

        // Sort files by creation time.
        filesWithCreationTimes.sort((a, b) => a.creationTime - b.creationTime);

        // Array to store the generated GUIDs.
        const guids = [];

        // Loop through the files and rename them.
        for (const fileInfo of filesWithCreationTimes) {
            const { path: filePath, name: oldName } = fileInfo;

            // Generate a new GUID.
            const newGuid = uuidv4();

            // Get the file extension.
            const extension = path.extname(oldName);

            // Construct the new file name.
            const newFilename = `${newGuid}`;

            // Construct the full new file path.
            const newFilePath = path.join(folderPath, newFilename);

            try {
                // Rename the file using the promise-based renameFile function.
                await renameFile(filePath, newFilePath);
                console.log(`Renamed: ${filePath} -> ${newFilePath}`);
                guids.push(newGuid);
            } catch (err) {
                console.error(`Error: Failed to rename '${filePath}' to '${newFilePath}'`, err);
            }
        }

        // Output the list of generated GUIDs.
        console.log('\nList of generated GUIDs (with extensions):');
        guids.forEach(guid => console.log(guid));
    } catch (err) {
        console.error('An error occurred:', err);
        process.exit(1);
    }
})();
