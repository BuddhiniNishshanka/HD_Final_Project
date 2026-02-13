import { parseXMLTemplate, type ParseResult } from './xml_parser';

export async function handleXMLFile(file: File): Promise<ParseResult> {
	try {
		const text = await file.text();
		const result = parseXMLTemplate(text);

		// Log or process result as needed
		if (!result.success) {
			console.error('XML parsing error:', result.error);
		}

		return result;
	} catch (err: any) {
		return { success: false, error: err.message };
	}
}
export async function loadXMLFromPath(path: string): Promise<ParseResult> {
	try {
		const res = await fetch(path);
		if (!res.ok) throw new Error(`Failed to load: ${res.statusText}`);
		const text = await res.text();
		return parseXMLTemplate(text);
	} catch (err: any) {
		return { success: false, error: err.message };
	}
}

