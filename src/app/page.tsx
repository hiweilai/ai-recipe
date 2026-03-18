"use client";

import { useState } from "react";
import { identities, meals, cuisines, commonIngredients, recipes, type Recipe } from "@/data/recipes";

interface FormData {
  identity: string;
  meal: string;
  likes: string[];
  mustHave: string[];
  mustNotHave: string[];
  cuisine: string;
}

export default function Home() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    identity: "",
    meal: "",
    likes: [],
    mustHave: [],
    mustNotHave: [],
    cuisine: "",
  });
  const [recommendations, setRecommendations] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [showRecipeDetail, setShowRecipeDetail] = useState<Recipe | null>(null);

  const handleIdentitySelect = (value: string) => {
    setFormData({ ...formData, identity: value });
  };

  const handleMealSelect = (value: string) => {
    setFormData({ ...formData, meal: value });
  };

  const handleCuisineSelect = (value: string) => {
    setFormData({ ...formData, cuisine: value });
  };

  const handleIngredientToggle = (type: "likes" | "mustHave" | "mustNotHave", value: string) => {
    const current = formData[type];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setFormData({ ...formData, [type]: updated });
  };

  const canProceed = () => {
    if (step === 1) return !!formData.identity;
    if (step === 2) return !!formData.meal;
    if (step === 3) return true; // 可选
    if (step === 4) return !!formData.cuisine;
    return false;
  };

  const getRecommendations = () => {
    setLoading(true);
    
    // 简单的推荐算法
    let filtered = recipes.filter((r) => {
      // 匹配菜系
      if (formData.cuisine !== "都可以" && r.cuisine !== formData.cuisine) {
        return false;
      }
      // 匹配餐次
      if (!r.meal.includes(formData.meal)) {
        return false;
      }
      // 匹配身份
      if (!r.identity.includes(formData.identity) && formData.identity !== "美食爱好者") {
        // 美食爱好者不限制身份
      }
      return true;
    });

    // 如果必须有食材，过滤
    if (formData.mustHave.length > 0) {
      filtered = filtered.filter((r) =>
        formData.mustHave.some((ing) =>
          r.ingredients.some((ri) => ri.includes(ing))
        )
      );
    }

    // 如果不能有食材，排除
    if (formData.mustNotHave.length > 0) {
      filtered = filtered.filter(
        (r) =>
          !formData.mustNotHave.some((ing) =>
            r.ingredients.some((ri) => ri.includes(ing))
          )
      );
    }

    // 随机打乱，取前3-5个
    filtered = filtered.sort(() => Math.random() - 0.5).slice(0, 5);

    // 如果过滤后为空，返回一些默认推荐
    if (filtered.length === 0) {
      filtered = recipes
        .filter((r) => r.meal.includes(formData.meal))
        .slice(0, 3);
    }

    setRecommendations(filtered);
    setLoading(false);
  };

  const nextStep = () => {
    if (step === 4) {
      getRecommendations();
    }
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
    setShowRecipeDetail(null);
  };

  const restart = () => {
    setStep(1);
    setFormData({
      identity: "",
      meal: "",
      likes: [],
      mustHave: [],
      mustNotHave: [],
      cuisine: "",
    });
    setRecommendations([]);
    setShowRecipeDetail(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-6 text-center">
          <h1 className="text-2xl font-bold text-gray-800">🍳 AI食谱推荐助手</h1>
          <p className="text-gray-500 mt-1">今天吃什么？AI帮你选！</p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Progress */}
        {step <= 4 && (
          <div className="flex items-center justify-center gap-2 mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                  s === step
                    ? "bg-[#00b894] text-white"
                    : s < step
                    ? "bg-[#00b894]/20 text-[#00b894]"
                    : "bg-gray-200 text-gray-400"
                }`}
              >
                {s < step ? "✓" : s}
              </div>
            ))}
          </div>
        )}

        {/* Step 1: Identity */}
        {step === 1 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-[#00b894] mb-4">
              Step 1: 你是谁？（必选）
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {identities.map((item) => (
                <button
                  key={item.value}
                  onClick={() => handleIdentitySelect(item.value)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    formData.identity === item.value
                      ? "border-[#00b894] bg-[#00b894]/5"
                      : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <div className="font-medium">{item.label}</div>
                  <div className="text-sm text-gray-400">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Meal */}
        {step === 2 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-[#00b894] mb-4">
              Step 2: 吃什么餐？（必选）
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {meals.map((item) => (
                <button
                  key={item.value}
                  onClick={() => handleMealSelect(item.value)}
                  className={`p-6 rounded-lg border-2 text-xl font-medium transition-all ${
                    formData.meal === item.value
                      ? "border-[#00b894] bg-[#00b894]/5"
                      : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Ingredients */}
        {step === 3 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-[#00b894] mb-4">
              Step 3: 食材偏好（可选）
            </h2>

            {/* 必须包含 */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-700 mb-2">必须有 🛒</h3>
              <p className="text-sm text-gray-400 mb-3">冰箱里现有的食材</p>
              <div className="flex flex-wrap gap-2">
                {commonIngredients.map((ing) => (
                  <button
                    key={ing}
                    onClick={() => handleIngredientToggle("mustHave", ing)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      formData.mustHave.includes(ing)
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {ing}
                  </button>
                ))}
              </div>
            </div>

            {/* 不能有 */}
            <div>
              <h3 className="font-medium text-gray-700 mb-2">不能有 🚫</h3>
              <p className="text-sm text-gray-400 mb-3">过敏或不吃的食材</p>
              <div className="flex flex-wrap gap-2">
                {commonIngredients.map((ing) => (
                  <button
                    key={ing}
                    onClick={() => handleIngredientToggle("mustNotHave", ing)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      formData.mustNotHave.includes(ing)
                        ? "bg-red-500 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {ing}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Cuisine */}
        {step === 4 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-[#00b894] mb-4">
              Step 4: 什么菜系？（必选）
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {cuisines.map((item) => (
                <button
                  key={item.value}
                  onClick={() => handleCuisineSelect(item.value)}
                  className={`p-4 rounded-lg border-2 text-lg font-medium transition-all ${
                    formData.cuisine === item.value
                      ? "border-[#00b894] bg-[#00b894]/5"
                      : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Results */}
        {step === 5 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-[#00b894] mb-4">
              🍽️ 推荐结果
            </h2>

            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div><span className="text-gray-400">身份：</span>{formData.identity}</div>
                <div><span className="text-gray-400">餐次：</span>{formData.meal}</div>
                <div><span className="text-gray-400">菜系：</span>{formData.cuisine}</div>
                <div><span className="text-gray-400">必须有：</span>{formData.mustHave.join("、") || "不限"}</div>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin w-8 h-8 border-4 border-[#00b894] border-t-transparent rounded-full mx-auto mb-2"></div>
                <p className="text-gray-500">AI正在为你推荐...</p>
              </div>
            ) : showRecipeDetail ? (
              /* Recipe Detail */
              <div>
                <button
                  onClick={() => setShowRecipeDetail(null)}
                  className="text-[#00b894] hover:underline mb-4"
                >
                  ← 返回推荐列表
                </button>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4">{showRecipeDetail.name}</h3>
                  <div className="flex gap-4 mb-4 text-sm text-gray-500">
                    <span>⏱️ {showRecipeDetail.time}</span>
                    <span>📊 {showRecipeDetail.difficulty}</span>
                    <span>🔥 {showRecipeDetail.calories}kcal</span>
                  </div>
                  <div className="mb-4">
                    <h4 className="font-medium mb-2">所需食材：</h4>
                    <div className="flex flex-wrap gap-2">
                      {showRecipeDetail.ingredients.map((ing, i) => (
                        <span key={i} className="bg-white px-2 py-1 rounded text-sm">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">烹饪步骤：</h4>
                    <ol className="space-y-2">
                      {showRecipeDetail.steps.map((step, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="text-[#00b894] font-medium">{i + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            ) : (
              /* Recommendations List */
              <div className="space-y-3">
                {recommendations.map((recipe) => (
                  <button
                    key={recipe.id}
                    onClick={() => setShowRecipeDetail(recipe)}
                    className="w-full text-left p-4 border border-gray-100 rounded-lg hover:border-[#00b894] transition-all"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{recipe.name}</h3>
                        <div className="flex gap-3 mt-1 text-sm text-gray-400">
                          <span>⏱️ {recipe.time}</span>
                          <span>📊 {recipe.difficulty}</span>
                        </div>
                      </div>
                      <span className="text-[#00b894]">→</span>
                    </div>
                  </button>
                ))}
                <button
                  onClick={getRecommendations}
                  className="w-full py-3 text-center text-gray-500 hover:text-[#00b894]"
                >
                  🔄 换一批
                </button>
              </div>
            )}
          </div>
        )}

        {/* Navigation Buttons */}
        {step <= 4 && (
          <div className="flex gap-3 mt-6">
            {step > 1 && (
              <button
                onClick={prevStep}
                className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-lg font-medium hover:bg-gray-200 transition-all"
              >
                上一步
              </button>
            )}
            <button
              onClick={nextStep}
              disabled={!canProceed()}
              className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                canProceed()
                  ? "bg-[#00b894] text-white hover:bg-[#00b894]/90"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {step === 4 ? "开始推荐" : "下一步"}
            </button>
          </div>
        )}

        {step === 5 && (
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep(4)}
              className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-lg font-medium hover:bg-gray-200 transition-all"
            >
              修改条件
            </button>
            <button
              onClick={restart}
              className="flex-1 py-3 bg-[#00b894] text-white rounded-lg font-medium hover:bg-[#00b894]/90 transition-all"
            >
              重新选择
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 text-sm">
        Made with ❤️ by 张总
      </footer>
    </div>
  );
}
