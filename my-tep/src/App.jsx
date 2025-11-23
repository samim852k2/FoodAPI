import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {
  // 🟢 categories স্টেটে API থেকে আসা সব ক্যাটাগরি রাখা হবে
  const [categories, setCategories] = useState([]);

  // 🟢 কম্পোনেন্ট প্রথমবার লোড হলে fetchCategories() চলবে
  useEffect(() => {
    fetchCategories();
  }, []);

  // 🟢 এই ফাংশনটি API থেকে ডেটা নিয়ে আসে
  const fetchCategories = async () => {
    try {
      // ⚡ API এ রিকোয়েস্ট পাঠানো হচ্ছে
      const res = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );

      // ⚡ API থেকে পাওয়া categories স্টেটে রাখা হচ্ছে
      setCategories(res.data.categories);
    } catch (error) {
      console.error("ডেটা আনতে সমস্যা হয়েছে:", error);
    }
  };

  return (
    <div>
      {/* 🟢 নিচে ক্যাটাগরি লিস্ট map দিয়ে দেখানো হচ্ছে */}
      {categories.map((item, index) => (
        <div key={index}>
          <h3>{item.strCategory}</h3>
          <img src={item.strCategoryThumb} alt={item.strCategory} />
          <p>{item.strCategoryDescription}</p>
        </div>
      ))}
    </div>
  );
};

export default App;