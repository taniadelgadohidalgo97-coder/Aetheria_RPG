// DataLoader.js
/**
 * Módulo para cargar múltiples archivos JSON de forma asíncrona.
 */
export default class DataLoader {
    
    static async loadAll(files) {
        const data = {};
        const basePath = './data/';

        const promises = files.map(fileName => 
            fetch(`${basePath}${fileName}.json`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`Error al cargar ${fileName}.json: ${response.statusText}`);
                    }
                    return response.json();
                })
                .then(json => {
                    data[fileName] = json;
                })
                .catch(error => {
                    console.error(error);
                    data[fileName] = {}; 
                })
        );

        await Promise.all(promises);
        
        console.log("Datos cargados exitosamente:", Object.keys(data));
        return data;
    }
}
