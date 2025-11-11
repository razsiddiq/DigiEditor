# 📝 Advanced Text Editor with Word Import

A professional, feature-rich text editor that replicates CKEditor functionality with **pixel-perfect Word document import** capabilities. This editor preserves all formatting, tables, fonts, and colors from your Word documents.

## ✨ Features

### Core Editing Features

- ✍️ **Rich Text Editing**: Full contenteditable support with live preview
- 🎨 **Text Formatting**: Bold, Italic, Underline, Strikethrough
- 📐 **Alignment**: Left, Center, Right, Justify
- 🔤 **Fonts**: Multiple font families (Arial, Times New Roman, Calibri, etc.)
- 📏 **Font Sizes**: 8pt to 36pt
- 🎨 **Colors**: Text color and background highlight color pickers
- 📋 **Lists**: Ordered and Unordered lists with indent/outdent
- 📊 **Tables**: Insert and format tables with custom rows/columns
- ↩️ **Undo/Redo**: Full history support
- 🧹 **Clear Formatting**: Remove all styles while keeping text

### 🌟 Word Import Feature (Main Highlight)

- 📄 **Import .docx files** with complete formatting preservation
- 🎯 **Pixel-Perfect**: Maintains original document design
- 📊 **Tables**: Preserves table structure, borders, and cell formatting
- 🎨 **Colors**: Keeps all text and background colors
- 🔤 **Fonts**: Maintains font families and sizes
- 📷 **Images**: Converts and embeds images as base64
- 📋 **Lists**: Preserves bullet and numbered lists
- 📑 **Headings**: Converts Word heading styles to HTML headings
- ✨ **Styles**: Maintains bold, italic, underline, and other character formatting

### Additional Features

- 💾 **Auto-Save**: Automatic localStorage backup
- 📤 **Export**: Save your work as HTML file
- ↶↷ **Complete Undo/Redo Support**: Every operation can be undone and redone
  - Works for all text edits
  - Works for table operations (add/delete rows, columns, tables)
  - Works for image operations (delete, reposition)
  - Visual feedback for each undo/redo
  - Keyboard shortcuts: Ctrl+Z (undo), Ctrl+Y (redo)
- ⌨️ **Keyboard Shortcuts**:
  - Ctrl/Cmd + B: Bold
  - Ctrl/Cmd + I: Italic
  - Ctrl/Cmd + U: Underline
  - Ctrl/Cmd + Z: Undo (with visual feedback)
  - Ctrl/Cmd + Y: Redo (with visual feedback)
  - Ctrl/Cmd + S: Export
- 🎯 **Drag & Drop**: Drop .docx files directly into the editor
- 📊 **Word Count**: Real-time word and character count
- 📱 **Responsive**: Works on desktop and tablet devices

### 🆕 Interactive Table & Image Editing

- 📊 **Table Manipulation**:
  - ➕ Add rows and columns dynamically
  - ➖ Delete rows and columns
  - 🗑️ Delete entire tables
  - Click any table to show controls
- 🖼️ **Image Manipulation**:
  - 📏 Resize images with real-time preview
  - ↻ Reset to original dimensions
  - 🖱️ **Drag & Drop to reposition** - Simply drag images anywhere in the document
  - 🗑️ Delete images
  - Click any image to show controls

## 🚀 How to Use

### Getting Started

1. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari)
2. No installation or server required - runs completely in the browser!

### Importing a Word Document

1. Click the **"📄 Import Word Document"** button in the toolbar
2. Select your `.docx` file
3. Wait for the conversion (usually takes 1-3 seconds)
4. Your document will appear with all formatting preserved!

**Alternative:** Drag and drop your `.docx` file directly into the editor area.

### Editing Text

- Use the toolbar buttons to format your text
- Select text first, then click formatting buttons
- Use color pickers to change text or background colors
- Insert tables by clicking the table button and specifying dimensions

### Editing Tables and Images

**For Tables:**

1. Click anywhere on a table to select it
2. A purple control panel will appear with options:
   - **Add Row**: Adds a new row at the bottom
   - **Add Column**: Adds a new column to the right
   - **Delete Row**: Removes the last row
   - **Delete Column**: Removes the rightmost column
   - **Delete Table**: Removes the entire table
3. Click outside or press ✖️ to close controls

**For Images:**

1. Click on any image to select it
2. A purple control panel will appear with options:
   - **Width/Height**: Enter new dimensions in pixels
   - **Apply**: Confirm the size change
   - **Reset**: Restore original dimensions
   - **Delete**: Remove the image
3. Images resize in real-time as you type
4. **Drag & Drop**: Simply grab and drag the image to any position in your document
   - A purple line indicator shows where the image will be placed
   - Release to drop the image in the new position
5. Click outside or press ✖️ to close controls

### Saving Your Work

- **Auto-Save**: Your work is automatically saved to browser storage every second
- **Export**: Click the "💾 Export" button to download your document as an HTML file
- **Manual Save**: Use Ctrl/Cmd + S to export quickly

## 🔧 Technical Details

### Technologies Used

- **HTML5**: Structure and contenteditable API
- **CSS3**: Modern styling with gradients and animations
- **JavaScript (Vanilla)**: No frameworks needed
- **Mammoth.js**: Word document conversion library
- **Local Storage**: Browser-based auto-save

### Word Import Process

1. User selects .docx file
2. File is read as ArrayBuffer
3. Mammoth.js parses the Word document structure
4. Custom style mapping preserves formatting
5. HTML is generated with inline styles
6. Enhanced processing ensures table and color preservation
7. Final HTML is inserted into the editor

### Browser Compatibility

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

**Note:** Modern browsers (2020+) work best for full feature support.

## 📋 Example Use Cases

### 1. Import a Formatted Resume

- Import your Word resume with all formatting intact
- Make quick edits in the browser
- Export as HTML for web publishing

### 2. Convert Word Reports

- Import technical reports with tables and charts
- Preserve all formatting and colors
- Share as HTML or continue editing

### 3. Document Editing

- Start from a Word template
- Add more content in the browser
- Maintain consistent styling throughout

## 🎯 What Gets Preserved from Word Documents

| Element             | Preserved  | Notes                                  |
| ------------------- | ---------- | -------------------------------------- |
| **Text Formatting** | ✅ Yes     | Bold, italic, underline, strikethrough |
| **Fonts**           | ✅ Yes     | Font family and size                   |
| **Colors**          | ✅ Yes     | Text color and highlights              |
| **Tables**          | ✅ Yes     | Structure, borders, cell formatting    |
| **Lists**           | ✅ Yes     | Bullets and numbering                  |
| **Headings**        | ✅ Yes     | H1-H6 conversion                       |
| **Images**          | ✅ Yes     | Embedded as base64                     |
| **Alignment**       | ✅ Yes     | Left, center, right, justify           |
| **Line Spacing**    | ⚠️ Partial | Basic spacing preserved                |
| **Margins**         | ⚠️ Partial | Page margins converted to padding      |
| **Headers/Footers** | ❌ No      | Not supported by mammoth.js            |
| **Track Changes**   | ❌ No      | Only final version imported            |

## 🐛 Troubleshooting

### Word Document Won't Import

- Ensure file is `.docx` format (not `.doc`)
- Check file isn't corrupted
- Try opening the file in Word first to verify it's valid
- Large files (>10MB) may take longer to process

### Formatting Looks Different

- Some complex Word features may not translate perfectly
- Custom fonts may fall back to web-safe fonts
- Page layout is converted to continuous flow
- Headers/footers are not imported

### Browser Issues

- Clear browser cache if auto-save isn't working
- Use incognito mode to test without extensions
- Update your browser to the latest version

## 📝 Tips for Best Results

1. **Word Document Preparation**:

   - Use standard fonts (Arial, Times New Roman, Calibri)
   - Avoid complex page layouts
   - Use Word's built-in table styles
   - Keep file size reasonable (<5MB for best performance)

2. **Using the Editor**:

   - Save frequently using Export button
   - Test import with small documents first
   - Use keyboard shortcuts for faster editing
   - Check word count to track your progress

3. **Table Editing**:
   - Click inside cells to edit content
   - Use formatting buttons while cursor is in table
   - Tables are fully editable after import

## 🔒 Privacy & Security

- **100% Local**: All processing happens in your browser
- **No Upload**: Documents never leave your computer
- **No Server**: No backend or cloud storage
- **Auto-Save**: Stored locally in browser only
- **Secure**: No data transmission or external APIs (except CDN for mammoth.js)

## 📦 File Structure

```
TextEditor/
├── index.html          # Main HTML file with UI
├── editor.js           # JavaScript functionality
└── README.md           # This documentation
```

## 🎓 Learning Resources

- **Mammoth.js**: [GitHub](https://github.com/mwilliamson/mammoth.js)
- **ContentEditable**: [MDN Docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/contenteditable)
- **execCommand**: [MDN Docs](https://developer.mozilla.org/en-US/docs/Web/API/Document/execCommand)

## 🚀 Future Enhancements (Potential)

- PDF export functionality
- Real-time collaboration
- Cloud storage integration
- More table editing features
- Custom styles and themes
- Spell check integration
- Formula editor
- Drawing tools

## 📄 License

Free to use and modify for personal and commercial projects.

---

**Enjoy your new text editor!** 🎉

For issues or questions, check the browser console for error messages.
