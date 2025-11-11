# 🎯 Table and Image Manipulation Guide

This guide explains how to use the new interactive features for tables and images in the text editor.

## 📊 Table Manipulation Features

### How to Access Table Controls

1. **Click on any table** in the editor
2. A purple control panel will appear above the table
3. The table will be highlighted with a blue outline

### Available Table Operations

#### ➕ Add Row

- Adds a new row at the bottom of the table
- New cells will have the same styling as existing cells
- Click "➕ Add Row" button

#### ➕ Add Column

- Adds a new column to the right side of the table
- All rows will get the new cell
- Click "➕ Add Column" button

#### ➖ Delete Row

- Removes the last row from the table
- Cannot delete if only one row remains
- Click "➖ Delete Row" button

#### ➖ Delete Column

- Removes the rightmost column from the table
- Cannot delete if only one column remains
- Click "➖ Delete Column" button

#### 🗑️ Delete Table

- Removes the entire table from the document
- Confirmation dialog will appear
- Click "🗑️ Delete Table" button

#### ✖️ Close Controls

- Closes the control panel without making changes
- Table remains in the document
- Click "✖️" button or click elsewhere

### Table Editing Tips

1. **Edit Cell Content**: Click directly in any cell to edit its content
2. **Apply Formatting**: Select text within cells and use the toolbar to format
3. **Multiple Tables**: Click on different tables to switch between them
4. **Nested Operations**: Add multiple rows/columns in succession

---

## 🖼️ Image Manipulation Features

### How to Access Image Controls

1. **Click on any image** in the editor
2. A purple control panel will appear above the image
3. The image will be highlighted with a blue outline

### Available Image Operations

#### 📏 Resize Image

**Method 1: Manual Input**

- Enter desired width in pixels
- Enter desired height in pixels
- Click "✓ Apply" button

**Method 2: Real-time Adjustment**

- Type new values in Width/Height fields
- Image resizes automatically as you type
- No need to click Apply

**Example:**

- Width: 400px
- Height: 300px

#### ↻ Reset Size

- Restores image to its original dimensions
- Useful if you want to undo manual resizing
- Click "↻ Reset" button

#### ⬆️ Move Image Up

- Repositions the image above the previous element in the document
- Moves image one position up in content flow
- Useful for rearranging image placement relative to text
- Click "⬆️ Move Up" button
- Shows error notification if already at the top
- Control panel automatically updates after move

#### ⬇️ Move Image Down

- Repositions the image below the next element in the document
- Moves image one position down in content flow
- Useful for placing images after specific paragraphs or sections
- Click "⬇️ Move Down" button
- Shows error notification if already at the bottom
- Control panel automatically updates after move

#### 🗑️ Delete Image

- Removes the image from the document
- Confirmation dialog will appear
- Click "🗑️ Delete" button

#### ✖️ Close Controls

- Closes the control panel without making changes
- Image remains in the document
- Click "✖️" button or click elsewhere

### Image Editing Tips

1. **Maintain Aspect Ratio**: Calculate proportional dimensions before resizing
2. **Preview Changes**: Real-time resizing lets you see changes immediately
3. **Undo Mistakes**: Use the Reset button to restore original size
4. **Maximum Size**: Images can be resized up to 2000px (width/height)
5. **Minimum Size**: Images must be at least 10px (width/height)
6. **Reposition Easily**: Use Move Up/Down repeatedly to place images exactly where you want
7. **Visual Flow**: Move images closer to relevant text for better document layout

---

## 🎨 Visual Indicators

### Selected Elements

- **Blue Outline**: 3px solid blue outline appears around selected elements
- **Control Panel**: Purple gradient panel with white buttons
- **Smooth Animation**: Controls slide down smoothly when appearing

### Button Colors

- **White Buttons**: Standard operations (Add, Resize, etc.)
- **Red Buttons**: Destructive operations (Delete)
- **Gray Buttons**: Close/Cancel operations

---

## ⌨️ Keyboard & Mouse Interactions

### Selection Behavior

- **Click Table/Image**: Selects the element and shows controls
- **Click Elsewhere**: Deselects and hides controls
- **Click Different Element**: Switches selection automatically

### Best Practices

1. **Single Selection**: Only one table or image can be selected at a time
2. **Clear Workspace**: Click outside editor to deselect all elements
3. **Confirmation**: Destructive actions (delete) always ask for confirmation
4. **Undo Support**: Use Ctrl+Z to undo deletions

---

## 📝 Usage Examples

### Example 1: Adding Data to an Imported Table

1. Import a Word document with a table
2. Click on the table to select it
3. Click "➕ Add Row" to add a new row
4. Click in the new cells to add data
5. Click "➕ Add Column" if you need more columns
6. Click outside to deselect when done

### Example 2: Resizing an Imported Image

1. Import a Word document with images
2. Click on an image to select it
3. Enter new dimensions (e.g., Width: 500, Height: 400)
4. Watch the image resize in real-time
5. Click "✓ Apply" to confirm (if needed)
6. Click "✖️" to close controls

### Example 3: Cleaning Up a Document

1. Import a Word document
2. Click on unwanted tables and delete them
3. Click on oversized images and resize them
4. Delete unnecessary images
5. Reorganize remaining content

---

## 🔧 Technical Details

### Table Operations

- **Row Addition**: Appends to the end of the table
- **Column Addition**: Appends to the right side
- **Row/Column Deletion**: Removes from the end (last row/column)
- **Border Preservation**: New cells inherit table styling
- **Cell Formatting**: Manual cell formatting is preserved

### Image Operations

- **Resize Method**: Uses CSS width/height properties
- **Aspect Ratio**: Not automatically maintained (manual control)
- **Original Dimensions**: Stored in naturalWidth/naturalHeight
- **Format Support**: All image formats (JPEG, PNG, GIF, WebP, Base64)

### Selection System

- **Single Selection**: Prevents multiple elements being selected
- **Auto-Deselect**: Clicking elsewhere removes selection
- **Control Cleanup**: Controls are properly removed when switching
- **Memory Management**: No memory leaks from control panels

---

## 🐛 Troubleshooting

### Table Controls Not Appearing

- **Issue**: Clicked on table but no controls show
- **Solution**: Click directly on a table cell, not just near it
- **Check**: Ensure JavaScript is enabled in browser

### Image Won't Resize

- **Issue**: Changing dimensions doesn't affect image
- **Solution**: Ensure values are within 10-2000px range
- **Check**: Click "✓ Apply" button after entering values

### Controls Won't Close

- **Issue**: Control panel stays visible
- **Solution**: Click the "✖️" close button
- **Alternative**: Click anywhere outside the editor area

### Delete Button Not Working

- **Issue**: Clicking delete doesn't remove element
- **Solution**: Confirm the deletion dialog that appears
- **Check**: Ensure the element is still selected (blue outline)

### Can't Delete Last Row/Column

- **Issue**: Delete row/column button doesn't work
- **Solution**: Tables must have at least 1 row and 1 column
- **Alternative**: Delete the entire table instead

---

## 💡 Pro Tips

1. **Quick Workflow**:

   - Double-click table cells to edit quickly
   - Use Tab key to move between cells
   - Right-click for browser's context menu

2. **Batch Operations**:

   - Add multiple rows before filling data
   - Resize all images to consistent dimensions
   - Use Ctrl+Z to undo multiple operations

3. **Clean Documents**:

   - Remove unnecessary tables to reduce clutter
   - Resize large images for better readability
   - Delete duplicate images

4. **Performance**:

   - Large tables (>50 rows) may slow down editor
   - Many large images can impact performance
   - Consider deleting unused elements

5. **Compatibility**:
   - All manipulations are saved when exporting
   - Modified tables work in all browsers
   - Resized images maintain proportions in export

---

## 📱 Mobile & Touch Support

- **Touch Selection**: Tap on tables or images to select
- **Touch Controls**: All buttons are touch-friendly
- **Responsive**: Control panels adapt to screen size
- **Scrolling**: Controls don't interfere with page scroll

---

## 🎓 Video Tutorial (Steps)

### For Tables:

1. Import a Word document with a table
2. Click anywhere on the table
3. See the purple control panel appear
4. Try clicking "➕ Add Row"
5. Try clicking "➕ Add Column"
6. Edit the new cells
7. Try deleting a row
8. Try deleting the entire table (cancel the confirmation)

### For Images:

1. Import a Word document with images
2. Click on an image
3. See the purple control panel appear
4. Change the width to 300
5. Watch it resize in real-time
6. Change the height to 200
7. Click "↻ Reset" to restore original size
8. Try deleting the image (cancel the confirmation)

---

## 🚀 Future Enhancements (Potential)

- [ ] Drag-and-drop row/column reordering
- [ ] Table cell merging/splitting
- [ ] Image cropping tool
- [ ] Maintain aspect ratio toggle
- [ ] Insert row/column at specific position
- [ ] Copy/paste table rows
- [ ] Image filters and effects
- [ ] Table border customization
- [ ] Bulk image resizing
- [ ] Image alignment options

---

**Happy Editing!** 🎉

For more information, check the main README.md file.
