# ↶↷ Undo / Redo Guide

## Complete Undo/Redo Support

Every action in the text editor can be **undone** and **redone**! From simple text edits to complex table manipulations and image repositioning - everything is reversible.

---

## 🎯 What Can Be Undone?

### ✅ Text Operations

- **Typing** and deleting text
- **Bold, italic, underline** formatting
- **Font** changes (family and size)
- **Colors** (text and highlights)
- **Alignment** (left, center, right, justify)
- **Lists** (bullet and numbered)
- **Indentation** changes

### ✅ Table Operations

- **Insert table** - Undo table creation
- **Add row** - Remove the added row
- **Add column** - Remove the added column
- **Delete row** - Restore the deleted row
- **Delete column** - Restore the deleted column
- **Delete table** - Restore the entire table

### ✅ Image Operations

- **Delete image** - Restore the deleted image
- **Drag & drop** - Return image to previous position
- **Resize image** - Revert to previous size

### ✅ Content Operations

- **Paste content** - Remove pasted content
- **Clear formatting** - Restore formatting
- **Word import** - Remove imported content

---

## ⌨️ How to Use

### Method 1: Keyboard Shortcuts (Recommended)

**Undo:**

- `Ctrl+Z` (Windows/Linux)
- `Cmd+Z` (Mac)

**Redo:**

- `Ctrl+Y` (Windows/Linux)
- `Ctrl+Shift+Z` (Windows/Linux/Mac)
- `Cmd+Shift+Z` (Mac)

### Method 2: Toolbar Buttons

Click the buttons in the toolbar:

- **↶ Undo** button - Undo last action
- **↷ Redo** button - Redo last undone action

---

## 🎨 Visual Feedback

### When You Undo:

- ✅ **Green notification**: "↶ Undo successful"
- 📊 **Status bar**: "Undo performed"
- 🔄 **Content reverts**: Changes are reversed
- 📝 **Word count updates**: Automatically recalculated

### When You Redo:

- ✅ **Green notification**: "↷ Redo successful"
- 📊 **Status bar**: "Redo performed"
- 🔄 **Content restored**: Changes are reapplied
- 📝 **Word count updates**: Automatically recalculated

### When Nothing to Undo/Redo:

- ⚠️ **Red notification**: "Nothing to undo/redo"
- No changes to content

---

## 📖 Usage Examples

### Example 1: Undo Table Row Addition

```
Action:
1. Add a row to a table
2. Notification: "Row added successfully (Ctrl+Z to undo)"
3. Press Ctrl+Z
4. Row is removed!
5. Press Ctrl+Y
6. Row is back!
```

### Example 2: Undo Image Deletion

```
Action:
1. Delete an image
2. Notification: "Image deleted successfully (Ctrl+Z to undo)"
3. Press Ctrl+Z
4. Image is restored!
```

### Example 3: Undo Multiple Operations

```
Action:
1. Add a row to table
2. Add another row
3. Delete a column
4. Press Ctrl+Z → Column restored
5. Press Ctrl+Z → Second row removed
6. Press Ctrl+Z → First row removed
7. Press Ctrl+Y three times → All changes reapplied
```

### Example 4: Undo Image Repositioning

```
Action:
1. Drag image from position A to position B
2. Notification: "Image repositioned successfully! (Ctrl+Z to undo)"
3. Press Ctrl+Z
4. Image returns to position A!
5. Press Ctrl+Y
6. Image returns to position B!
```

---

## 🔍 How It Works

### Browser's Native Undo Stack

The editor uses the browser's built-in `contenteditable` undo stack, which automatically tracks all DOM mutations. This means:

✅ **Reliable** - Uses battle-tested browser APIs
✅ **Fast** - Native performance
✅ **Comprehensive** - Tracks all changes automatically
✅ **Memory Efficient** - Browser manages the history

### State Saving

Before complex operations (table/image manipulation), we:

1. **Save current state** using `saveUndoState()`
2. **Perform the operation** (add row, delete image, etc.)
3. **Notify user** that Ctrl+Z can undo
4. **Update UI** with feedback

### Technical Implementation

```javascript
// Save state before operation
saveUndoState();

// Perform operation
selectedTable.insertRow();

// User can now undo
```

---

## 💡 Pro Tips

### 1. Undo/Redo Chain

You can undo **multiple times** in a row:

```
Ctrl+Z, Ctrl+Z, Ctrl+Z → Undo last 3 actions
Ctrl+Y, Ctrl+Y → Redo 2 of them
```

### 2. Notifications Show Undo Availability

Every operation that can be undone shows:

```
"✓ Operation successful (Ctrl+Z to undo)"
```

### 3. Safe Experimentation

Because everything can be undone:

- ✅ Try different layouts
- ✅ Experiment with tables
- ✅ Reposition images
- ✅ Make bold changes
- ✅ Press Ctrl+Z if you don't like it!

### 4. Redo Preserves Work

If you undo too much by accident:

- Don't panic!
- Just press `Ctrl+Y` to redo
- Your work is still there

### 5. New Actions Clear Redo Stack

If you:

1. Make changes
2. Undo them (Ctrl+Z)
3. Make NEW changes
4. The redo stack is cleared (can't redo step 1)

This is standard behavior in all editors.

---

## 🎯 Undo Limits

### History Size

The browser typically stores:

- **~100-1000 actions** in the undo stack
- Varies by browser and memory
- More than enough for typical editing

### When Undo History is Cleared

The undo stack is cleared when:

- ❌ Page is refreshed/reloaded
- ❌ Browser is closed
- ❌ Content is explicitly cleared
- ✅ Auto-save to localStorage preserves content, but not undo history

### What Cannot Be Undone

Only these actions can't be undone:

- ❌ **Page refresh** - Clears all history
- ❌ **Browser close** - Loses all state
- ❌ **Export operation** - Doesn't affect content

---

## 🧪 Testing Undo/Redo

### Quick Test:

1. **Type some text**

   - Press Ctrl+Z → Text disappears
   - Press Ctrl+Y → Text reappears

2. **Insert a table**

   - Press Ctrl+Z → Table removed
   - Press Ctrl+Y → Table back

3. **Add 3 rows to a table**

   - Press Ctrl+Z three times → All rows removed
   - Press Ctrl+Y three times → All rows back

4. **Delete an image**

   - Press Ctrl+Z → Image restored
   - Press Ctrl+Y → Image deleted again

5. **Drag an image**
   - Press Ctrl+Z → Image returns to old position
   - Press Ctrl+Y → Image back in new position

### Expected Results:

✅ All operations should be perfectly reversible
✅ Multiple undo/redo operations should work smoothly
✅ Notifications should appear for each action
✅ Word count should update correctly

---

## ⚠️ Important Notes

### 1. Control Panels Auto-Close on Undo

When you undo, any open table/image control panels automatically close. This prevents confusion.

### 2. Word Count Updates

After undo/redo, the word count automatically updates to reflect the current content.

### 3. Undo After Word Import

If you import a Word document and don't like it:

- Press `Ctrl+Z` immediately
- The entire import is reversed!

### 4. Sequential Operations

For best results:

- Complete one operation before starting another
- Let the undo stack save between major actions
- Don't rapid-fire multiple operations

---

## 🔧 Troubleshooting

### Problem: Undo doesn't work

**Solutions:**

- Ensure editor has focus (click in editor area)
- Try using Ctrl+Z instead of toolbar button
- Check browser console for errors
- Refresh page and try again

### Problem: Redo is grayed out

**Causes:**

- Nothing to redo (haven't undone anything)
- Made new changes after undo (redo stack cleared)
- This is normal behavior

### Problem: Undo goes too far back

**Solution:**

- Use Ctrl+Y to redo forward
- Be more selective with undo (undo once at a time)
- Remember each Ctrl+Z undoes one action

### Problem: Can't undo Word import

**Solution:**

- Press Ctrl+Z immediately after import
- If you made changes after import, you'll need to undo those first
- Then keep pressing Ctrl+Z to remove import

---

## 📊 Comparison with Other Editors

| Feature                | Our Editor  | Microsoft Word | Google Docs |
| ---------------------- | ----------- | -------------- | ----------- |
| **Undo Text**          | ✅ Yes      | ✅ Yes         | ✅ Yes      |
| **Undo Tables**        | ✅ Yes      | ✅ Yes         | ✅ Yes      |
| **Undo Images**        | ✅ Yes      | ✅ Yes         | ✅ Yes      |
| **Keyboard Shortcuts** | ✅ Ctrl+Z/Y | ✅ Ctrl+Z/Y    | ✅ Ctrl+Z/Y |
| **Visual Feedback**    | ✅ Yes      | ⚠️ Limited     | ⚠️ Limited  |
| **Undo Hints**         | ✅ Yes      | ❌ No          | ❌ No       |
| **History Depth**      | ✅ 100-1000 | ✅ 100+        | ✅ 100+     |

---

## 🚀 Advanced Use Cases

### Use Case 1: Experimental Editing

**Scenario:** Try different layouts without commitment

**Steps:**

1. Create current layout
2. Try alternative design
3. Don't like it? Ctrl+Z
4. Try another approach
5. Keep pressing Ctrl+Z until you find the best version
6. Use Ctrl+Y to revisit alternatives

### Use Case 2: Safe Deletion

**Scenario:** Delete content but might need it later

**Steps:**

1. Delete tables, images, or text
2. Continue editing
3. Later realize you need deleted content
4. Press Ctrl+Z multiple times to go back
5. Copy the content you need
6. Press Ctrl+Y to return to current state
7. Paste the recovered content

### Use Case 3: Version Exploration

**Scenario:** Compare different versions

**Steps:**

1. Create version A
2. Make changes to create version B
3. Press Ctrl+Z to see version A
4. Press Ctrl+Y to see version B
5. Press Ctrl+Z again to see A
6. Decide which you prefer
7. Use Ctrl+Y or leave at A

---

## 🎓 Learning Exercise

**Try this 5-minute exercise:**

1. Type a paragraph
2. Press Ctrl+Z → Paragraph gone
3. Press Ctrl+Y → Paragraph back
4. Insert a table (3x3)
5. Add 2 rows
6. Add 1 column
7. Press Ctrl+Z three times → Table back to 3x3
8. Press Ctrl+Z again → Table gone
9. Press Ctrl+Y four times → Table restored with added rows/columns
10. Delete the table
11. Press Ctrl+Z → Table restored!

**Result:** You now understand undo/redo completely! 🎉

---

## 📝 Summary

**Undo/Redo in this editor is:**

✅ **Comprehensive** - Works for all operations
✅ **Easy** - Just press Ctrl+Z or Ctrl+Y
✅ **Visual** - Clear notifications and feedback
✅ **Reliable** - Uses browser's native undo stack
✅ **Unlimited** - Hundreds of actions can be undone
✅ **Safe** - Experiment without fear
✅ **Intuitive** - Works exactly as expected

**Never worry about making mistakes again!** 🚀

---

**For more features:**

- `README.md` - Complete feature list
- `FEATURE_GUIDE.md` - Detailed instructions
- `QUICK_START.md` - Getting started guide
