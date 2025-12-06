"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts"
// 假设 DimensionBar 位于 charts 目录下
import { DimensionBar } from '@/components/charts/DimensionBar' 

interface MBTIScores {
  E: number
  I: number
  S: number
  N: number
  T: number
  F: number
  J: number
  P: number
}

// 职业数据
const personalityDescriptions: Record<string, { title: string; description: string; careers: string[] }> = {
  INTJ: {
    title: "建筑师型",
    description: "富有想象力和战略性的思考者，凡事都有计划。适合从事需要创新思维和长期规划的工作。",
    careers: ["AI算法工程师", "深度学习研究员", "数据科学家", "技术架构师"]
  },
  INTP: {
    title: "逻辑学家型",
    description: "具有创造性的思考者，对知识有着不可遏制的渴望。擅长技术和研究性工作。",
    careers: ["机器学习工程师", "自然语言处理专家", "软件开发", "量子计算研究"]
  },
  ENTJ: {
    title: "指挥官型",
    description: "大胆、富有想象力且意志强大的领导者。适合管理和战略规划岗位。",
    careers: ["AI项目经理", "技术创业家", "数据治理顾问", "产品经理 (AI方向)"]
  },
  ENTP: {
    title: "辩论家型",
    description: "聪明好奇的思考者，无法抗拒智力上的挑战。适合咨询和创意工作。",
    careers: ["AI伦理顾问", "技术顾问", "解决方案架构师", "RPA开发"]
  },
  INFJ: {
    title: "提倡者型",
    description: "安静而神秘，同时鼓舞人心且不知疲倦的理想主义者。适合教育和咨询工作。",
    careers: ["人机交互设计师", "数据分析师 (公益)", "技术文档工程师", "AI教育专家"]
  },
  INFP: {
    title: "调停者型",
    description: "诗意、善良的利他主义者，总是热情地捍卫自己的理念。适合创意和人文工作。",
    careers: ["AI内容生成", "用户体验研究员 (UX)", "数字艺术设计师", "数据可视化专家"]
  },
  ENFJ: {
    title: "主人公型",
    description: "魅力非凡的领导者，有能力让听众着迷。适合管理和公关工作。",
    careers: ["AI技术推广大使", "教育科技顾问", "客户成功经理 (SaaS)", "数据团队领导"]
  },
  ENFP: {
    title: "竞选者型",
    description: "热情、有创造力且社交能力强的自由派。适合营销和创业工作。",
    careers: ["技术产品营销", "AI应用布道师", "增长黑客", "技术社区经理"]
  },
  ISTJ: {
    title: "物流师型",
    description: "实际且注重事实的个人，可靠性不容置疑。适合管理和技术工作。",
    careers: ["网络安全分析师", "IT运维工程师", "数据库管理员", "质量保证(QA)工程师"]
  },
  ISFJ: {
    title: "守卫者型",
    description: "非常专注且温暖的守护者，时刻准备捍卫所爱之人。适合医疗和教育工作。",
    careers: ["医疗信息技术", "教育系统管理员", "数据合规专员", "前端开发"]
  },
  ESTJ: {
    title: "总经理型",
    description: "出色的管理者，在管理事务和人员方面无与伦比。适合管理和行政工作。",
    careers: ["技术部门主管", "IT项目协调员", "系统集成经理", "技术销售"]
  },
  ESFJ: {
    title: "执政官型",
    description: "极有同情心、受欢迎且关心他人的合作者。适合服务和教育行业。",
    careers: ["技术支持经理", "实施顾问", "IT培训师", "客户关系管理(CRM)"]
  },
  ISTP: {
    title: "鉴赏家型",
    description: "大胆而务实的实验者，擅长使用各种工具。适合工程和技术工作。",
    careers: ["DevOps工程师", "嵌入式系统工程师", "硬件工程师", "网络架构师"]
  },
  ISFP: {
    title: "探险家型",
    description: "灵活的艺术家，时刻准备探索和体验新事物。适合艺术和设计工作。",
    careers: ["游戏开发", "UI/UX设计师", "Web前端开发", "创意技术专家"]
  },
  ESTP: {
    title: "企业家型",
    description: "聪明、精力充沛且善于察言观色的。适合销售和管理工作。",
    careers: ["技术销售代表", "商业智能(BI)分析师", "产品经理助理", "数据分析师"]
  },
  ESFP: {
    title: "表演者型",
    description: "自发的、精力充沛的且热情的表演者。适合娱乐和服务行业。",
    careers: ["技术招聘专家", "产品演示专家", "销售工程师", "客户服务"]
  }
}

export default function ResultsPage() {
  const searchParams = useSearchParams()
  const [mbtiType, setMbtiType] = useState("")
  const [scores, setScores] = useState<MBTIScores | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const type = searchParams.get("type") || "INTJ"
    setMbtiType(type)
    
    // 生成模拟分数
    const generateScores = (type: string): MBTIScores => {
      const baseScores = {
        E: type.includes("E") ? 65 : 35,
        I: type.includes("I") ? 65 : 35,
        S: type.includes("S") ? 60 : 40,
        N: type.includes("N") ? 60 : 40,
        T: type.includes("T") ? 70 : 30,
        F: type.includes("F") ? 70 : 30,
        J: type.includes("J") ? 75 : 25,
        P: type.includes("P") ? 75 : 25
      }
      return baseScores
    }
    
    setScores(generateScores(type))
    setLoading(false)
  }, [searchParams])

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">正在生成您的性格分析报告...</p>
        </div>
      </div>
    )
  }

  const personality = personalityDescriptions[mbtiType] || personalityDescriptions["INTJ"]
  
  // 雷达图数据
  const radarData = scores ? [
    { dimension: "外向(E) vs 内向(I)", value: scores.E > scores.I ? scores.E : scores.I, fullMark: 100 },
    { dimension: "实感(S) vs 直觉(N)", value: scores.S > scores.N ? scores.S : scores.N, fullMark: 100 },
    { dimension: "思考(T) vs 情感(F)", value: scores.T > scores.F ? scores.T : scores.F, fullMark: 100 },
    { dimension: "判断(J) vs 知觉(P)", value: scores.J > scores.P ? scores.J : scores.P, fullMark: 100 },
  ] : []

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      {/* 标题部分 */}
      <div className="text-center mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 sm:mb-4 text-gray-800">🎉 你的性格类型分析报告</h1>
        <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2 tracking-wide">
          {mbtiType}
        </div>
        <p className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700">{personality.title}</p>
      </div>

      {/* 主要内容卡片 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        
        {/* 左侧：性格描述 & 推荐职业 */}
        <Card className="shadow-xl sm:shadow-2xl border-t-4 border-blue-500">
          <CardHeader>
            <CardTitle className="text-xl sm:text-2xl">📝 性格核心描述</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <p className="text-base sm:text-lg leading-relaxed text-gray-700 border-b pb-4">
                {personality.description}
              </p>
              
              {/* 典型特征卡片 */}
              <div className="bg-blue-50 p-4 sm:p-5 rounded-xl border border-blue-200">
                <h3 className="font-bold text-base sm:text-lg text-blue-800 mb-3">🎯 典型特征：</h3>
                <ul className="space-y-2 text-blue-700 list-disc pl-4 sm:pl-5">
                  <li className="text-sm sm:text-base">喜欢深度思考和分析问题</li>
                  <li className="text-sm sm:text-base">重视逻辑和系统性的方法</li>
                  <li className="text-sm sm:text-base">追求知识和能力的发展</li>
                  <li className="text-sm sm:text-base">独立且目标明确</li>
                </ul>
              </div>

              {/* 推荐职业方向 */}
              <div>
                <h3 className="font-bold text-gray-800 text-base sm:text-lg mb-3">💼 推荐职业方向 (AI/CS)：</h3>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {personality.careers.map((career, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 sm:px-4 sm:py-2 bg-purple-100 text-purple-800 rounded-full font-semibold text-xs sm:text-sm shadow-md transition hover:bg-purple-200 hover:scale-105"
                    >
                      {career}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 右侧：维度分析 & 分数 */}
        <Card className="shadow-xl sm:shadow-2xl border-t-4 border-purple-500">
          <CardHeader>
            <CardTitle className="text-xl sm:text-2xl">📊 维度分析</CardTitle>
          </CardHeader>
          <CardContent>
            
            {/* 雷达图 - 向上居中 */}
            <div className="h-[220px] sm:h-[260px] mb-4 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-2 sm:p-4 border border-gray-200">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  data={radarData}
                  margin={{ top: 10, right: 30, bottom: 10, left: 30 }}
                >
                  <PolarGrid stroke="#e0e0e0" strokeWidth={1} />
                  <PolarAngleAxis 
                    dataKey="dimension" 
                    stroke="#4f46e5" 
                    fontSize={12}
                    tickFormatter={(v) => {
                      const match = v.match(/^([^ ]+)/)
                      return match ? match[1] : v
                    }}
                  />
                  <PolarRadiusAxis 
                    angle={90} 
                    domain={[0, 100]} 
                    stroke="#94a3b8" 
                    strokeWidth={1}
                    tickCount={6}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Radar
                    name="得分"
                    dataKey="value"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.6}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* 维度百分比卡片 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-6">
              <div className="bg-blue-50 p-2 sm:p-3 rounded-lg text-center border border-blue-200">
                <div className="text-xs sm:text-sm text-blue-600 font-medium mb-1">外向(E)</div>
                <div className="text-lg sm:text-xl font-bold text-blue-700">{scores?.E}%</div>
              </div>
              <div className="bg-purple-50 p-2 sm:p-3 rounded-lg text-center border border-purple-200">
                <div className="text-xs sm:text-sm text-purple-600 font-medium mb-1">内向(I)</div>
                <div className="text-lg sm:text-xl font-bold text-purple-700">{scores?.I}%</div>
              </div>
              <div className="bg-green-50 p-2 sm:p-3 rounded-lg text-center border border-green-200">
                <div className="text-xs sm:text-sm text-green-600 font-medium mb-1">实感(S)</div>
                <div className="text-lg sm:text-xl font-bold text-green-700">{scores?.S}%</div>
              </div>
              <div className="bg-yellow-50 p-2 sm:p-3 rounded-lg text-center border border-yellow-200">
                <div className="text-xs sm:text-sm text-yellow-600 font-medium mb-1">直觉(N)</div>
                <div className="text-lg sm:text-xl font-bold text-yellow-700">{scores?.N}%</div>
              </div>
            </div>

            {/* 详细分数条形图 */}
            <div className="pt-4 border-t">
              <h3 className="font-bold text-gray-800 text-base sm:text-lg mb-3">📈 详细分数分析：</h3>
              {scores && (
                <div className='space-y-4'>
                  {/* E/I 维度 */}
                  <DimensionBar
                    label="外向(E)" value={scores.E} colorA="bg-blue-500"
                    inverse="内向(I)" inverseValue={scores.I} colorB="bg-purple-500"
                  />

                  {/* S/N 维度 */}
                  <DimensionBar
                    label="实感(S)" value={scores.S} colorA="bg-green-500"
                    inverse="直觉(N)" inverseValue={scores.N} colorB="bg-yellow-500"
                  />

                  {/* T/F 维度 */}
                  <DimensionBar
                    label="思考(T)" value={scores.T} colorA="bg-red-500"
                    inverse="情感(F)" inverseValue={scores.F} colorB="bg-pink-500"
                  />

                  {/* J/P 维度 */}
                  <DimensionBar
                    label="判断(J)" value={scores.J} colorA="bg-indigo-500"
                    inverse="知觉(P)" inverseValue={scores.P} colorB="bg-teal-500"
                  />
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 操作按钮 */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-8 sm:mt-10 border-t pt-6 sm:pt-8">
        <Button
          size="lg"
          onClick={() => window.location.href = "/careers"}
          className="px-6 sm:px-8 py-2.5 sm:py-3 text-base sm:text-lg bg-blue-600 hover:bg-blue-700 shadow-lg w-full sm:w-auto"
        >
          探索职业方向
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={() => window.location.href = "/chat"}
          className="px-6 sm:px-8 py-2.5 sm:py-3 text-base sm:text-lg border-purple-500 text-purple-600 hover:bg-purple-50 shadow-lg w-full sm:w-auto"
        >
          咨询AI职业顾问
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={() => window.location.href = "/mbti-test"}
          className="px-6 sm:px-8 py-2.5 sm:py-3 text-base sm:text-lg border-gray-300 w-full sm:w-auto"
        >
          重新测试
        </Button>
      </div>

      {/* 提示信息 */}
      <div className="mt-8 sm:mt-12 p-4 sm:p-5 bg-yellow-50 border border-yellow-300 rounded-xl text-center shadow-md">
        <p className="text-sm sm:text-base text-yellow-800 font-medium">
          💡 提示：MBTI测试结果仅供参考，个人的职业发展还受到教育背景、工作经验、
          个人兴趣等多种因素影响。建议结合AI职业顾问的建议进行综合规划。
        </p>
      </div>
    </div>
  )
}