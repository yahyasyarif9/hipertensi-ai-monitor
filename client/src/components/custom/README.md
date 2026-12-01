# 📦 Custom Components

> Folder ini untuk components custom dengan desain SVG Anda

## 🎯 Purpose

Folder ini dibuat untuk memisahkan components baru (custom design) dari components existing. Dengan cara ini:
- ✅ Components lama tetap ada (backup)
- ✅ Bisa test design baru tanpa merusak yang lama
- ✅ Mudah switch antara old & new design
- ✅ Clean code organization

---

## 📁 Structure

```
components/custom/
├── README.md           (This file)
├── CustomCard.jsx      (Template: Card component)
├── CustomButton.jsx    (Template: Button variants)
├── CustomInput.jsx     (Template: Form inputs)
├── CustomNav.jsx       (Template: Navigation)
└── CustomModal.jsx     (Template: Modal/Dialog)
```

---

## 🚀 How to Use

### **1. Create New Custom Component**

Example: `CustomCard.jsx`

```jsx
export default function CustomCard({ 
  children, 
  variant = "default",
  onClick 
}) {
  const variants = {
    default: "custom-card",
    highlight: "custom-card bg-gradient-to-r from-teal-50 to-blue-50",
    bordered: "custom-card border-2 border-teal-500",
  };

  return (
    <div 
      className={variants[variant]}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
```

### **2. Use in Your Pages**

```jsx
// pages/Dashboard.jsx
import CustomCard from '../components/custom/CustomCard';

export default function Dashboard() {
  return (
    <CustomCard variant="highlight">
      <h2>Blood Pressure</h2>
      <p>130/85 mmHg</p>
    </CustomCard>
  );
}
```

---

## 📋 Template Components

### **CustomCard.jsx** - Card dengan variants
- Default card
- Highlight card (gradient)
- Bordered card
- Shadow variants

### **CustomButton.jsx** - Button dengan states
- Primary button
- Secondary button
- Outline button
- Icon button
- Loading state
- Disabled state

### **CustomInput.jsx** - Form inputs
- Text input
- Number input
- Select dropdown
- Textarea
- Checkbox/Radio
- Error states

### **CustomNav.jsx** - Navigation
- Horizontal nav (desktop)
- Vertical nav (mobile)
- Active states
- Dropdown menu

### **CustomModal.jsx** - Modal/Dialog
- Centered modal
- Full-screen modal
- Bottom sheet (mobile)
- Backdrop overlay

---

## 🎨 Styling Approach

### **Option 1: Use Tailwind Classes**
```jsx
<div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg">
  Content
</div>
```

### **Option 2: Use Custom CSS Classes**
```jsx
<div className="custom-card">
  Content
</div>
```

### **Option 3: Mix Both**
```jsx
<div className="custom-card bg-gradient-to-r from-teal-500 to-blue-500">
  Content
</div>
```

---

## 🔄 Migration Strategy

### **Phase 1: Create Custom Components**
1. Buat component baru di folder ini
2. Test component secara isolated
3. Dokumentasikan props & variants

### **Phase 2: Gradual Replacement**
1. Import custom component di 1 page
2. Replace old component dengan new component
3. Test functionality (data masih work)
4. Commit jika sudah oke

### **Phase 3: Cleanup**
1. Setelah semua page pakai custom components
2. Archive atau delete old components
3. Update documentation

---

## ✅ Checklist

- [ ] CustomCard.jsx created
- [ ] CustomButton.jsx created
- [ ] CustomInput.jsx created
- [ ] CustomNav.jsx created
- [ ] CustomModal.jsx created
- [ ] Test all components in Storybook/isolated
- [ ] Migrate Dashboard to use custom components
- [ ] Migrate Medications to use custom components
- [ ] Migrate Home to use custom components
- [ ] Migrate IoTSimulator to use custom components
- [ ] Update documentation
- [ ] Remove old components

---

## 🎓 Examples

### **Example 1: Custom Dashboard Card**

```jsx
// components/custom/DashboardCard.jsx
import CustomCard from './CustomCard';

export default function DashboardCard({ 
  title, 
  value, 
  icon: Icon,
  trend 
}) {
  return (
    <CustomCard>
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-teal-50 p-3">
          <Icon className="h-6 w-6 text-teal-600" />
        </div>
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
          {trend && (
            <p className="text-xs text-green-600">{trend}</p>
          )}
        </div>
      </div>
    </CustomCard>
  );
}
```

### **Example 2: Custom Form**

```jsx
// components/custom/CustomForm.jsx
import CustomInput from './CustomInput';
import CustomButton from './CustomButton';

export default function CustomForm({ onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <CustomInput 
        label="Nama Obat"
        placeholder="Contoh: Amlodipine"
        required
      />
      <CustomInput 
        label="Dosis"
        placeholder="Contoh: 5 mg"
        required
      />
      <CustomButton type="submit" variant="primary">
        Simpan
      </CustomButton>
    </form>
  );
}
```

---

## 📚 Resources

- **Tailwind CSS Docs:** https://tailwindcss.com/docs
- **React Docs:** https://react.dev
- **Lucide Icons:** https://lucide.dev
- **CSS Variables:** https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties

---

**Happy Coding! 🚀**
