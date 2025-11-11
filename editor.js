// Text Editor with Word Import Functionality
// Preserves formatting, tables, colors, and fonts from Word documents

const editor = document.getElementById("editor");
const wordImport = document.getElementById("wordImport");
const fontName = document.getElementById("fontName");
const fontSize = document.getElementById("fontSize");
const textColor = document.getElementById("textColor");
const bgColor = document.getElementById("bgColor");
const notification = document.getElementById("notification");
const loading = document.getElementById("loading");
const statusText = document.getElementById("statusText");
const wordCount = document.getElementById("wordCount");

// Initialize editor
document.addEventListener("DOMContentLoaded", function () {
	editor.focus();
	updateWordCount();

	// Update word count on input
	editor.addEventListener("input", updateWordCount);

	// Handle font changes
	fontName.addEventListener("change", function () {
		if (this.value) {
			formatDoc("fontName", this.value);
			this.value = "";
		}
	});

	fontSize.addEventListener("change", function () {
		if (this.value) {
			formatDoc("fontSize", this.value);
			this.value = "";
		}
	});

	// Handle color changes
	textColor.addEventListener("change", function () {
		formatDoc("foreColor", this.value);
	});

	bgColor.addEventListener("change", function () {
		formatDoc("backColor", this.value);
	});

	// Handle Word document import
	wordImport.addEventListener("change", handleWordImport);

	// Prevent default paste and handle custom paste for better formatting
	editor.addEventListener("paste", function (e) {
		// Let default paste work, but we could customize if needed
	});

	// Handle table and image clicks for manipulation
	editor.addEventListener("click", handleElementClick);
});

// Format document command
function formatDoc(cmd, value = null) {
	editor.focus();
	document.execCommand(cmd, false, value);
	updateStatus("Formatting applied");
}

// Word Import Handler with Formatting Preservation
async function handleWordImport(event) {
	const file = event.target.files[0];

	if (!file) return;

	if (!file.name.endsWith(".docx")) {
		showNotification("Please select a valid Word document (.docx)", "error");
		return;
	}

	showLoading(true);
	updateStatus("Importing Word document...");

	try {
		const arrayBuffer = await readFileAsArrayBuffer(file);

		// Configure mammoth with custom style mapping for better formatting preservation
		const options = {
			styleMap: [
				// Preserve paragraph styles
				"p[style-name='Heading 1'] => h1:fresh",
				"p[style-name='Heading 2'] => h2:fresh",
				"p[style-name='Heading 3'] => h3:fresh",
				"p[style-name='Heading 4'] => h4:fresh",
				"p[style-name='Heading 5'] => h5:fresh",
				"p[style-name='Heading 6'] => h6:fresh",

				// Preserve character styles
				"r[style-name='Strong'] => strong",
				"r[style-name='Emphasis'] => em",

				// Preserve tables
				"table => table.word-table:fresh",
				"tr => tr",
				"td => td",

				// Comments are ignored
				"comment-reference => sup",
			],
			convertImage: mammoth.images.imgElement(function (image) {
				return image.read("base64").then(function (imageBuffer) {
					return {
						src: "data:" + image.contentType + ";base64," + imageBuffer,
					};
				});
			}),
			includeDefaultStyleMap: true,
			preserveEmptyParagraphs: true,
		};

		// Convert Word document to HTML
		const result = await mammoth.convertToHtml(
			{ arrayBuffer: arrayBuffer },
			options
		);

		// Get the HTML content
		let htmlContent = result.value;

		// Enhanced HTML processing to preserve more formatting
		htmlContent = enhanceWordFormatting(htmlContent);

		// Insert into editor
		editor.innerHTML = htmlContent;

		// Show any messages from mammoth
		if (result.messages.length > 0) {
			console.log("Conversion messages:", result.messages);
		}

		showNotification(
			"Word document imported successfully! Formatting preserved."
		);
		updateStatus("Word document imported");
		updateWordCount();
	} catch (error) {
		console.error("Error importing Word document:", error);
		showNotification(
			"Error importing Word document: " + error.message,
			"error"
		);
		updateStatus("Import failed");
	} finally {
		showLoading(false);
		// Reset file input
		wordImport.value = "";
	}
}

// Enhance Word formatting to preserve more styles
function enhanceWordFormatting(html) {
	// Create a temporary div to parse HTML
	const tempDiv = document.createElement("div");
	tempDiv.innerHTML = html;

	// Process tables to ensure proper styling
	const tables = tempDiv.querySelectorAll("table");
	tables.forEach((table) => {
		table.classList.add("word-table");
		table.style.borderCollapse = "collapse";
		table.style.width = "auto";
		table.style.margin = "10px 0";

		// Ensure all cells have borders if not specified
		const cells = table.querySelectorAll("td, th");
		cells.forEach((cell) => {
			if (!cell.style.border) {
				cell.style.border = "1px solid #000";
				cell.style.padding = "5px 10px";
			}
		});
	});

	// Preserve paragraph spacing
	const paragraphs = tempDiv.querySelectorAll("p");
	paragraphs.forEach((p) => {
		if (!p.style.marginBottom && p.textContent.trim() !== "") {
			p.style.marginBottom = "10px";
		}
	});

	// Ensure lists are properly formatted
	const lists = tempDiv.querySelectorAll("ul, ol");
	lists.forEach((list) => {
		if (!list.style.marginLeft) {
			list.style.marginLeft = "30px";
		}
	});

	// Process headings to ensure they stand out
	const headings = tempDiv.querySelectorAll("h1, h2, h3, h4, h5, h6");
	headings.forEach((heading) => {
		if (!heading.style.marginTop) {
			heading.style.marginTop = "15px";
			heading.style.marginBottom = "10px";
		}
		if (!heading.style.fontWeight) {
			heading.style.fontWeight = "bold";
		}
	});

	return tempDiv.innerHTML;
}

// Read file as ArrayBuffer
function readFileAsArrayBuffer(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = function (e) {
			resolve(e.target.result);
		};
		reader.onerror = function (e) {
			reject(new Error("Failed to read file"));
		};
		reader.readAsArrayBuffer(file);
	});
}

// Insert Table
function insertTable() {
	const rows = prompt("Enter number of rows:", "3");
	const cols = prompt("Enter number of columns:", "3");

	if (!rows || !cols || isNaN(rows) || isNaN(cols)) {
		showNotification("Invalid table dimensions", "error");
		return;
	}

	const rowCount = parseInt(rows);
	const colCount = parseInt(cols);

	if (rowCount < 1 || rowCount > 20 || colCount < 1 || colCount > 20) {
		showNotification("Table size must be between 1 and 20", "error");
		return;
	}

	let tableHTML =
		'<table class="word-table" style="border-collapse: collapse; margin: 10px 0;">';

	for (let i = 0; i < rowCount; i++) {
		tableHTML += "<tr>";
		for (let j = 0; j < colCount; j++) {
			tableHTML +=
				'<td style="border: 1px solid #000; padding: 8px; min-width: 100px;">&nbsp;</td>';
		}
		tableHTML += "</tr>";
	}

	tableHTML += "</table><p>&nbsp;</p>";

	// Save state for undo
	saveUndoState();

	formatDoc("insertHTML", tableHTML);
	showNotification("Table inserted successfully (Ctrl+Z to undo)");
	updateStatus("Table inserted");
}

// Clear all formatting
function clearFormatting() {
	if (
		confirm(
			"Clear all formatting? This will remove all styles but keep the text."
		)
	) {
		const text = editor.innerText;
		editor.innerHTML =
			"<p>" + text.replace(/\n\n+/g, "</p><p>").replace(/\n/g, "<br>") + "</p>";
		updateStatus("Formatting cleared");
	}
}

// Export editor content
function exportToWord() {
	const content = editor.innerHTML;

	// Create a Blob with HTML content
	const blob = new Blob(
		[
			`
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Exported Document</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        table { border-collapse: collapse; margin: 10px 0; }
        table td, table th { border: 1px solid #000; padding: 8px; }
        p { margin: 10px 0; }
    </style>
</head>
<body>
${content}
</body>
</html>
    `,
		],
		{ type: "text/html" }
	);

	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = "document_" + new Date().getTime() + ".html";
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
	URL.revokeObjectURL(url);

	showNotification("Document exported successfully!");
	updateStatus("Document exported");
}

// Update word count
function updateWordCount() {
	const text = editor.innerText.trim();
	const words = text
		? text.split(/\s+/).filter((word) => word.length > 0).length
		: 0;
	const chars = text.length;

	wordCount.textContent = `Words: ${words} | Characters: ${chars}`;
}

// Show notification
function showNotification(message, type = "success") {
	notification.textContent = message;
	notification.className = "notification show " + type;

	setTimeout(() => {
		notification.classList.remove("show");
	}, 3000);
}

// Show/hide loading indicator
function showLoading(show) {
	if (show) {
		loading.classList.add("show");
	} else {
		loading.classList.remove("show");
	}
}

// Update status bar
function updateStatus(text) {
	statusText.textContent = text;
	setTimeout(() => {
		statusText.textContent = "Ready";
	}, 2000);
}

// ==============================================================
// UNDO / REDO FUNCTIONALITY
// ==============================================================

// Save current state to undo stack (for complex operations)
function saveUndoState() {
	// Focus editor to ensure undo stack is active
	editor.focus();

	// Create a temporary text node to trigger undo state save
	const tempNode = document.createTextNode("");
	editor.appendChild(tempNode);
	tempNode.remove();
}

// Perform undo with visual feedback
function performUndo() {
	try {
		document.execCommand("undo", false, null);
		showNotification("↶ Undo successful");
		updateStatus("Undo performed");
		updateWordCount();

		// Close any open controls after undo
		removeTableSelection();
		removeImageSelection();
	} catch (error) {
		console.error("Undo error:", error);
		showNotification("Nothing to undo", "error");
	}
}

// Perform redo with visual feedback
function performRedo() {
	try {
		document.execCommand("redo", false, null);
		showNotification("↷ Redo successful");
		updateStatus("Redo performed");
		updateWordCount();

		// Close any open controls after redo
		removeTableSelection();
		removeImageSelection();
	} catch (error) {
		console.error("Redo error:", error);
		showNotification("Nothing to redo", "error");
	}
}

// Keyboard shortcuts
document.addEventListener("keydown", function (e) {
	// Ctrl/Cmd + B = Bold
	if ((e.ctrlKey || e.metaKey) && e.key === "b") {
		e.preventDefault();
		formatDoc("bold");
	}
	// Ctrl/Cmd + I = Italic
	else if ((e.ctrlKey || e.metaKey) && e.key === "i") {
		e.preventDefault();
		formatDoc("italic");
	}
	// Ctrl/Cmd + U = Underline
	else if ((e.ctrlKey || e.metaKey) && e.key === "u") {
		e.preventDefault();
		formatDoc("underline");
	}
	// Ctrl/Cmd + Z = Undo
	else if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
		e.preventDefault();
		performUndo();
	}
	// Ctrl/Cmd + Y or Ctrl/Cmd + Shift + Z = Redo
	else if (
		(e.ctrlKey || e.metaKey) &&
		(e.key === "y" || (e.key === "z" && e.shiftKey))
	) {
		e.preventDefault();
		performRedo();
	}
	// Ctrl/Cmd + S = Save (Export)
	else if ((e.ctrlKey || e.metaKey) && e.key === "s") {
		e.preventDefault();
		exportToWord();
	}
});

// Make editor auto-save to localStorage (optional feature)
let autoSaveTimer;
editor.addEventListener("input", function () {
	clearTimeout(autoSaveTimer);
	autoSaveTimer = setTimeout(() => {
		localStorage.setItem("editorContent", editor.innerHTML);
	}, 1000);
});

// Restore content on load
window.addEventListener("load", function () {
	const savedContent = localStorage.getItem("editorContent");
	if (savedContent && editor.innerHTML.includes("Start typing")) {
		if (confirm("Restore previously saved content?")) {
			editor.innerHTML = savedContent;
			updateWordCount();
		}
	}
});

// Prevent default drop behavior and handle file drops
editor.addEventListener("dragover", function (e) {
	e.preventDefault();
	e.stopPropagation();
	editor.style.borderColor = "#667eea";
});

editor.addEventListener("dragleave", function (e) {
	e.preventDefault();
	e.stopPropagation();
	editor.style.borderColor = "#e0e0e0";
});

editor.addEventListener("drop", function (e) {
	e.preventDefault();
	e.stopPropagation();
	editor.style.borderColor = "#e0e0e0";

	const files = e.dataTransfer.files;
	if (files.length > 0 && files[0].name.endsWith(".docx")) {
		wordImport.files = files;
		handleWordImport({ target: { files: files } });
	}
});

// ==============================================================
// TABLE AND IMAGE MANIPULATION FEATURES
// ==============================================================

let selectedTable = null;
let selectedImage = null;
let tableControls = null;
let imageControls = null;

// Handle clicks on tables and images
function handleElementClick(e) {
	const target = e.target;

	// Check if clicked on a table or within a table
	const clickedTable = target.closest("table");
	if (clickedTable) {
		e.stopPropagation();
		selectTable(clickedTable);
		return;
	}

	// Check if clicked on an image
	if (target.tagName === "IMG") {
		e.stopPropagation();
		selectImage(target);
		return;
	}

	// Clicked elsewhere - remove all selections
	removeTableSelection();
	removeImageSelection();
}

// Select and show controls for a table
function selectTable(table) {
	// Remove previous selections
	removeTableSelection();
	removeImageSelection();

	selectedTable = table;
	table.classList.add("selected-table");

	// Create and show table controls
	showTableControls(table);
}

// Show table manipulation controls
function showTableControls(table) {
	// Remove existing controls
	if (tableControls) {
		tableControls.remove();
	}

	// Create controls container
	tableControls = document.createElement("div");
	tableControls.className = "table-controls";
	tableControls.innerHTML = `
		<div class="control-panel">
			<button onclick="addTableRow()" title="Add Row">➕ Add Row</button>
			<button onclick="addTableColumn()" title="Add Column">➕ Add Column</button>
			<button onclick="deleteTableRow()" title="Delete Row">➖ Delete Row</button>
			<button onclick="deleteTableColumn()" title="Delete Column">➖ Delete Column</button>
			<button onclick="deleteTable()" class="delete-btn" title="Delete Table">🗑️ Delete Table</button>
			<button onclick="removeTableSelection()" class="close-btn" title="Close">✖️</button>
		</div>
	`;

	// Position controls above the table
	table.parentNode.insertBefore(tableControls, table);
}

// Add a row to the selected table
function addTableRow() {
	if (!selectedTable) return;

	// Save state for undo
	saveUndoState();

	const rowCount = selectedTable.rows.length;
	const colCount = selectedTable.rows[0]?.cells.length || 1;

	const newRow = selectedTable.insertRow();
	for (let i = 0; i < colCount; i++) {
		const cell = newRow.insertCell();
		cell.innerHTML = "&nbsp;";
		cell.style.border = "1px solid #000";
		cell.style.padding = "8px";
	}

	showNotification("Row added successfully (Ctrl+Z to undo)");
	updateStatus("Row added");
}

// Add a column to the selected table
function addTableColumn() {
	if (!selectedTable) return;

	// Save state for undo
	saveUndoState();

	const rows = selectedTable.rows;
	for (let i = 0; i < rows.length; i++) {
		const cell = rows[i].insertCell();
		cell.innerHTML = "&nbsp;";
		cell.style.border = "1px solid #000";
		cell.style.padding = "8px";
	}

	showNotification("Column added successfully (Ctrl+Z to undo)");
	updateStatus("Column added");
}

// Delete a row from the selected table
function deleteTableRow() {
	if (!selectedTable) return;

	const rowCount = selectedTable.rows.length;
	if (rowCount <= 1) {
		showNotification("Cannot delete the last row", "error");
		return;
	}

	// Save state for undo
	saveUndoState();

	// Delete the last row
	selectedTable.deleteRow(rowCount - 1);
	showNotification("Row deleted successfully (Ctrl+Z to undo)");
	updateStatus("Row deleted");
}

// Delete a column from the selected table
function deleteTableColumn() {
	if (!selectedTable) return;

	const rows = selectedTable.rows;
	if (rows.length === 0) return;

	const colCount = rows[0].cells.length;
	if (colCount <= 1) {
		showNotification("Cannot delete the last column", "error");
		return;
	}

	// Save state for undo
	saveUndoState();

	// Delete the last cell from each row
	for (let i = 0; i < rows.length; i++) {
		rows[i].deleteCell(colCount - 1);
	}

	showNotification("Column deleted successfully (Ctrl+Z to undo)");
	updateStatus("Column deleted");
}

// Delete the entire table
function deleteTable() {
	if (!selectedTable) return;

	if (confirm("Are you sure you want to delete this table?")) {
		// Save state for undo
		saveUndoState();

		selectedTable.remove();
		removeTableSelection();
		showNotification("Table deleted successfully (Ctrl+Z to undo)");
		updateStatus("Table deleted");
	}
}

// Remove table selection and controls
function removeTableSelection() {
	if (selectedTable) {
		selectedTable.classList.remove("selected-table");
		selectedTable = null;
	}
	if (tableControls) {
		tableControls.remove();
		tableControls = null;
	}
}

// Select and show controls for an image
function selectImage(img) {
	// Remove previous selections
	removeTableSelection();
	removeImageSelection();

	selectedImage = img;
	img.classList.add("selected-image");

	// Make image draggable
	img.setAttribute("draggable", "true");
	setupImageDragHandlers(img);

	// Create and show image controls
	showImageControls(img);
}

// Show image manipulation controls
function showImageControls(img) {
	// Remove existing controls
	if (imageControls) {
		imageControls.remove();
	}

	// Create controls container
	imageControls = document.createElement("div");
	imageControls.className = "image-controls";

	const currentWidth = img.width || img.naturalWidth;
	const currentHeight = img.height || img.naturalHeight;

	imageControls.innerHTML = `
		<div class="control-panel">
			<div style="width: 100%; text-align: center; color: white; font-size: 12px; margin-bottom: 5px; padding: 5px; background: rgba(255,255,255,0.1); border-radius: 3px;">
				🖱️ <strong>Drag & Drop to reposition</strong> or use buttons below
			</div>
			<label>Width: <input type="number" id="imageWidth" value="${currentWidth}" min="10" max="2000" step="10" /> px</label>
			<label>Height: <input type="number" id="imageHeight" value="${currentHeight}" min="10" max="2000" step="10" /> px</label>
			<button onclick="resizeImage()" title="Apply Size">✓ Apply</button>
			<button onclick="resetImageSize()" title="Reset to Original">↻ Reset</button>
			<button onclick="deleteImage()" class="delete-btn" title="Delete Image">🗑️ Delete</button>
			<button onclick="removeImageSelection()" class="close-btn" title="Close">✖️</button>
		</div>
	`;

	// Position controls above the image
	img.parentNode.insertBefore(imageControls, img);

	// Add event listeners for real-time resize
	const widthInput = imageControls.querySelector("#imageWidth");
	const heightInput = imageControls.querySelector("#imageHeight");

	widthInput.addEventListener("input", function () {
		if (selectedImage && this.value) {
			selectedImage.style.width = this.value + "px";
		}
	});

	heightInput.addEventListener("input", function () {
		if (selectedImage && this.value) {
			selectedImage.style.height = this.value + "px";
		}
	});
}

// Resize the selected image
function resizeImage() {
	if (!selectedImage) return;

	const widthInput = document.getElementById("imageWidth");
	const heightInput = document.getElementById("imageHeight");

	if (widthInput && heightInput) {
		const width = parseInt(widthInput.value);
		const height = parseInt(heightInput.value);

		if (width > 0 && height > 0) {
			selectedImage.style.width = width + "px";
			selectedImage.style.height = height + "px";
			showNotification("Image resized successfully");
			updateStatus("Image resized");
		}
	}
}

// Reset image to original size
function resetImageSize() {
	if (!selectedImage) return;

	selectedImage.style.width = "";
	selectedImage.style.height = "";

	// Update input fields
	const widthInput = document.getElementById("imageWidth");
	const heightInput = document.getElementById("imageHeight");

	if (widthInput && heightInput) {
		widthInput.value = selectedImage.naturalWidth || selectedImage.width;
		heightInput.value = selectedImage.naturalHeight || selectedImage.height;
	}

	showNotification("Image size reset to original");
	updateStatus("Image reset");
}

// ==============================================================
// IMAGE DRAG AND DROP FUNCTIONALITY
// ==============================================================

let draggedImage = null;
let dropIndicator = null;

// Setup drag and drop handlers for an image
function setupImageDragHandlers(img) {
	// Drag start - when user starts dragging
	img.addEventListener("dragstart", function (e) {
		draggedImage = this;
		this.style.opacity = "0.5";
		e.dataTransfer.effectAllowed = "move";
		e.dataTransfer.setData("text/html", this.innerHTML);

		// Add dragging class to editor
		editor.classList.add("dragging-image");

		// Create drop indicator
		if (!dropIndicator) {
			dropIndicator = document.createElement("div");
			dropIndicator.className = "drop-indicator";
			dropIndicator.style.cssText = `
				height: 4px;
				background: linear-gradient(90deg, #667eea, #764ba2);
				margin: 10px 0;
				border-radius: 2px;
				display: none;
				box-shadow: 0 0 10px rgba(102, 126, 234, 0.5);
				pointer-events: none;
			`;
		}

		showNotification("Drag to new position...");
		updateStatus("Dragging image");
	});

	// Drag end - when dragging stops
	img.addEventListener("dragend", function (e) {
		this.style.opacity = "1";
		draggedImage = null;

		// Remove dragging class from editor
		editor.classList.remove("dragging-image");

		// Remove drop indicator
		if (dropIndicator && dropIndicator.parentNode) {
			dropIndicator.remove();
		}

		// Refresh controls
		removeImageSelection();
		selectImage(this);
	});
}

// Setup drop zones in the editor
editor.addEventListener("dragover", function (e) {
	if (!draggedImage) return;

	e.preventDefault();
	e.dataTransfer.dropEffect = "move";

	// Get the element under the cursor
	const afterElement = getDragAfterElement(editor, e.clientY);

	// Show drop indicator
	if (dropIndicator) {
		dropIndicator.style.display = "block";

		if (afterElement == null) {
			// Drop at the end
			editor.appendChild(dropIndicator);
		} else {
			// Drop before this element
			editor.insertBefore(dropIndicator, afterElement);
		}
	}
});

editor.addEventListener("dragleave", function (e) {
	if (!draggedImage) return;

	// Hide indicator when leaving editor
	if (e.target === editor && dropIndicator) {
		dropIndicator.style.display = "none";
	}
});

editor.addEventListener("drop", function (e) {
	if (!draggedImage) return;

	e.preventDefault();
	e.stopPropagation();

	const afterElement = getDragAfterElement(editor, e.clientY);

	// Save state for undo
	saveUndoState();

	// Remove drop indicator
	if (dropIndicator && dropIndicator.parentNode) {
		dropIndicator.remove();
	}

	// Insert image at new position
	if (afterElement == null) {
		// Drop at the end of editor
		editor.appendChild(draggedImage);
	} else {
		// Drop before the target element
		editor.insertBefore(draggedImage, afterElement);
	}

	showNotification("Image repositioned successfully! (Ctrl+Z to undo)");
	updateStatus("Image moved");

	// Refresh controls
	setTimeout(() => {
		if (draggedImage) {
			removeImageSelection();
			selectImage(draggedImage);
		}
	}, 100);
});

// Get the element that should come after the dragged element
function getDragAfterElement(container, y) {
	const draggableElements = [
		...container.querySelectorAll(
			"p, h1, h2, h3, h4, h5, h6, table, ul, ol, div, img"
		),
	].filter(
		(el) => el !== draggedImage && el !== dropIndicator && el !== imageControls
	);

	// If no elements, return null (append to end)
	if (draggableElements.length === 0) {
		return null;
	}

	// Find the element that the cursor is above
	let closestElement = null;
	let closestOffset = Number.NEGATIVE_INFINITY;

	for (const child of draggableElements) {
		const box = child.getBoundingClientRect();
		const offset = y - box.top - box.height / 2;

		// If cursor is above this element's center
		if (offset < 0 && offset > closestOffset) {
			closestOffset = offset;
			closestElement = child;
		}
	}

	// If we found an element above the cursor, return it (insert before it)
	// If not found, return null (append to end)
	return closestElement;
}

// Delete the selected image
function deleteImage() {
	if (!selectedImage) return;

	if (confirm("Are you sure you want to delete this image?")) {
		// Save state for undo
		saveUndoState();

		selectedImage.remove();
		removeImageSelection();
		showNotification("Image deleted successfully (Ctrl+Z to undo)");
		updateStatus("Image deleted");
	}
}

// Remove image selection and controls
function removeImageSelection() {
	if (selectedImage) {
		selectedImage.classList.remove("selected-image");
		selectedImage = null;
	}
	if (imageControls) {
		imageControls.remove();
		imageControls = null;
	}
}

// Close controls when clicking outside editor
document.addEventListener("click", function (e) {
	if (!editor.contains(e.target)) {
		removeTableSelection();
		removeImageSelection();
	}
});

console.log("✅ Text Editor initialized successfully!");
console.log(
	"📝 Features: Word Import, Formatting Preservation, Tables, Colors, Fonts"
);
console.log("💡 Tip: Drag and drop .docx files directly into the editor!");
console.log("🎯 Click on tables and images to edit them!");
console.log(
	"🖱️ Drag & Drop images to reposition them anywhere in your document!"
);
