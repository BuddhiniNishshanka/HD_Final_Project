import { loadXMLFromPath } from '$lib/utils/xml/xml_manager';

export async function loadTemplate(path: string) {
    try{
        let templateObj = await loadXMLFromPath(path);
        return templateObj;
    } catch (e) {
        console.error("Error loading data from xml file through path", e);
        return -1;
    }
}
