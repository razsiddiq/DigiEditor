# 🚀 Quick Start Guide - Table & Image Editing

## 5-Minute Tutorial

### Setup (30 seconds)

1. Open `index.html` in your browser
2. The editor is ready to use!

---

## Testing Table Features (2 minutes)

### Option 1: Import a Word Document

```
1. Click "📄 Import Word Document"
2. Select any .docx file with tables
3. Wait for import to complete
4. Click on any table in the document
```

### Option 2: Insert a New Table

```
1. Click the "📊 Table" button in the toolbar
2. Enter rows: 3, columns: 3
3. Click OK
4. Click on the newly inserted table
```

### Option 3: Use Test Content

```
1. Open test-demo.html in a browser
2. Copy the content (Ctrl+A, Ctrl+C)
3. Paste into the editor (Ctrl+V)
4. Click on any table
```

### Now Try These Actions:

- ✅ Click **"➕ Add Row"** → See new row appear
- ✅ Click **"➕ Add Column"** → See new column appear
- ✅ Click **"➖ Delete Row"** → Last row disappears
- ✅ Click **"➖ Delete Column"** → Last column disappears
- ✅ Click inside a cell and type text
- ✅ Click **"✖️"** to close controls

---

## Testing Image Features (2 minutes)

### Option 1: Import a Word Document

```
1. Click "📄 Import Word Document"
2. Select any .docx file with images
3. Wait for import to complete
4. Click on any image in the document
```

### Option 2: Use Test Content

```
1. Open test-demo.html in a browser
2. Copy the content (Ctrl+A, Ctrl+C)
3. Paste into the editor (Ctrl+V)
4. Click on any image
```

### Now Try These Actions:

- ✅ Change **Width** to 300 → Image resizes instantly
- ✅ Change **Height** to 200 → Image adjusts
- ✅ Click **"✓ Apply"** → Confirms size
- ✅ Click **"↻ Reset"** → Back to original
- ✅ **Drag the image** → Hold and drag to any position in the document
- ✅ See the **purple line** → Shows where image will be placed
- ✅ **Release** → Image moves to new position
- ✅ Try different sizes (400x300, 500x400, etc.)
- ✅ Click **"✖️"** to close controls

---

## Common Use Cases

### Use Case 1: Editing Imported Tables

**Scenario:** You imported a Word document with a table that needs more rows

**Steps:**

1. Import your .docx file
2. Click on the table
3. Click "➕ Add Row" multiple times
4. Fill in the new data
5. Click outside to deselect

**Time:** 30 seconds

---

### Use Case 2: Resizing Large Images

**Scenario:** Imported images are too large

**Steps:**

1. Import your .docx file
2. Click on an oversized image
3. Set Width: 400, Height: 300
4. Image resizes automatically
5. Click "✖️" to close

**Time:** 15 seconds

---

### Use Case 3: Removing Unwanted Content

**Scenario:** Document has extra tables/images you don't need

**Steps:**

1. Click on unwanted table
2. Click "🗑️ Delete Table"
3. Confirm deletion
4. Click on unwanted image
5. Click "🗑️ Delete"
6. Confirm deletion

**Time:** 10 seconds per item

---

### Use Case 4: Repositioning Images with Drag & Drop

**Scenario:** Image is in the wrong place, needs to be near a specific paragraph

**Steps:**

1. Click on the image to select it
2. Click and hold on the image
3. Drag it to the desired location
4. Watch the purple line indicator show where it will go
5. Release to drop the image in place

**Time:** 2-3 seconds

---

## Visual Guide

### What You'll See

#### When You Click a Table:

```
┌─────────────────────────────────────────────┐
│ [➕ Add Row] [➕ Add Column] [➖ Delete Row] │
│ [➖ Delete Column] [🗑️ Delete Table] [✖️]    │
└─────────────────────────────────────────────┘
        ↓ (Purple control panel)
┏━━━━━━━━━━━━━━━━━━━━━━━━━┓ ← Blue outline
┃  Table Cell  │  Cell 2  ┃
┃──────────────┼──────────┃
┃  Cell 3      │  Cell 4  ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

#### When You Click an Image:

```
┌────────────────────────────────────────────────┐
│ Width: [400] px  Height: [300] px              │
│ [✓ Apply] [↻ Reset] [🗑️ Delete] [✖️]          │
└────────────────────────────────────────────────┘
        ↓ (Purple control panel)
┏━━━━━━━━━━━━━━━━━━┓ ← Blue outline
┃                  ┃
┃   Your Image     ┃
┃                  ┃
┗━━━━━━━━━━━━━━━━━━┛
```

---

## Keyboard Shortcuts

While editing tables/images:

- **Escape** - Deselect (click outside instead)
- **Ctrl+Z** - Undo deletion
- **Tab** (in table cells) - Move to next cell
- **Click anywhere** - Deselect and close controls

---

## Tips & Tricks

### 🎯 Selection Tips

- **Single Click** on table/image to select
- **Click Outside** editor to deselect all
- **Only One** element can be selected at a time
- **Blue Outline** shows selected element

### ⚡ Quick Actions

- **Real-time Resize**: Just type in width/height fields
- **Batch Add**: Click "Add Row" multiple times quickly
- **Quick Delete**: Ctrl+Z works after deletions
- **Auto-styling**: New rows/columns match existing style

### 💡 Best Practices

1. **Test First**: Try operations on test content before important documents
2. **Save Often**: Export (Ctrl+S) after major changes
3. **Undo Safety**: Remember Ctrl+Z works for deletions
4. **Confirm Dialogs**: Pay attention to delete confirmations

---

## Troubleshooting

### ❓ Controls Don't Appear

**Problem:** Clicked but no purple panel shows

**Solutions:**

- ✅ Click directly ON the table cell or image
- ✅ Ensure element is fully loaded
- ✅ Refresh page and try again
- ✅ Check browser console for errors (F12)

---

### ❓ Can't Delete Row/Column

**Problem:** Delete button doesn't work

**Solutions:**

- ✅ Tables need at least 1 row AND 1 column
- ✅ Delete the entire table if it's the last row/column
- ✅ Confirm you clicked the correct button

---

### ❓ Image Won't Resize

**Problem:** Entering numbers doesn't change size

**Solutions:**

- ✅ Values must be between 10-2000 pixels
- ✅ Wait for real-time update (automatic)
- ✅ Click "✓ Apply" if needed
- ✅ Try clicking "↻ Reset" then resize again

---

### ❓ Controls Won't Close

**Problem:** Panel stays visible

**Solutions:**

- ✅ Click the "✖️" close button
- ✅ Click anywhere outside the editor
- ✅ Click on a different element
- ✅ Refresh page if stuck

---

## Next Steps

1. ✅ **Read Full Documentation**: Check `FEATURE_GUIDE.md` for detailed info
2. ✅ **Import Real Documents**: Test with your actual Word files
3. ✅ **Experiment**: Try all the buttons and features
4. ✅ **Export Results**: Save your work as HTML (Ctrl+S)
5. ✅ **Share Feedback**: Report any issues or suggestions

---

## Quick Reference Card

| Action              | Steps                              |
| ------------------- | ---------------------------------- |
| Select Table        | Click on any table cell            |
| Select Image        | Click on image                     |
| Add Table Row       | Click table → "➕ Add Row"         |
| Add Table Column    | Click table → "➕ Add Column"      |
| Delete Table Row    | Click table → "➖ Delete Row"      |
| Delete Table Column | Click table → "➖ Delete Column"   |
| Delete Entire Table | Click table → "🗑️ Delete Table"    |
| Resize Image        | Click image → Enter width/height   |
| Reset Image Size    | Click image → "↻ Reset"            |
| Drag & Drop Image   | Click image → Drag to new position |
| Delete Image        | Click image → "🗑️ Delete"          |
| Close Controls      | Click "✖️" or click outside        |
| Deselect Everything | Click outside editor area          |
| Undo Action         | Ctrl+Z                             |

---

## Video Tutorial Script (If Recording)

**Duration:** 3.5 minutes

1. **0:00-0:30** - Open editor, import Word doc
2. **0:30-1:00** - Click table, add row, add column
3. **1:00-1:30** - Delete row, delete column
4. **1:30-2:00** - Click image, resize it
5. **2:00-2:30** - Drag and drop image to reposition it
6. **2:30-3:00** - Reset image, delete image
7. **3:00-3:30** - Delete table, show undo

---

**🎉 You're all set! Start editing tables and images like a pro!**

For detailed documentation, see: `FEATURE_GUIDE.md`  
For general editor info, see: `README.md`
