import { useEffect, useState } from 'react';

const emptyForm = {
  title: '',
  price: '',
  category: 'electronics',
  description: '',
  image: '',
};

const ProductForm = ({ mode, initialData, onSubmit, onCancel }) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || '',
        price: initialData.price || '',
        category: initialData.category || 'electronics',
        description: initialData.description || '',
        image: initialData.image || '',
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      price: Number(form.price),
      image: form.image || 'https://via.placeholder.com/300',
      rating: { rate: 4.2, count: 1 },
    });
  };

  return (
    <form className="modal-form" onSubmit={submit}>
      <label>Title
        <input name="title" value={form.title} onChange={handleChange} required />
      </label>
      <label>Price
        <input type="number" name="price" value={form.price} onChange={handleChange} required />
      </label>
      <label>Category
        <input name="category" value={form.category} onChange={handleChange} required />
      </label>
      <label>Description
        <textarea name="description" value={form.description} onChange={handleChange} rows="3" required />
      </label>
      <label>Image URL
        <input name="image" value={form.image} onChange={handleChange} />
      </label>
      <div className="button-row end">
        <button type="button" className="ghost-button" onClick={onCancel}>Cancel</button>
        <button type="submit" className="primary-button">{mode === 'edit' ? 'Save Changes' : 'Create Product'}</button>
      </div>
    </form>
  );
};

export default ProductForm;
