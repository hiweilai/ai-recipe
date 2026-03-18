import { NextResponse } from "next/server";

// 预置菜谱数据（简化版，实际可以从数据库读取）
const recipes = [
  {
    id: 1,
    name: "番茄炒蛋",
    cuisine: "中餐",
    meal: ["午餐", "晚餐"],
    time: "15分钟",
    difficulty: "简单",
    ingredients: ["番茄", "鸡蛋", "盐", "糖"],
    steps: ["番茄切块，鸡蛋打散", "炒鸡蛋", "加入番茄", "调味出锅"]
  }
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { identity, meal, cuisine, likes, mustHave, mustNotHave } = body;

    // 简单的过滤逻辑
    let filtered = recipes.filter((r) => {
      if (cuisine !== "都可以" && r.cuisine !== cuisine) return false;
      if (!r.meal.includes(meal)) return false;
      return true;
    });

    return NextResponse.json({
      success: true,
      data: {
        recipes: filtered.length > 0 ? filtered : recipes.slice(0, 3)
      }
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "推荐服务出错" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "AI食谱推荐API"
  });
}
