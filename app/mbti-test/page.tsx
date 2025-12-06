"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

// 题目接口定义
interface Question {
  id: string
  text: string
  dimension: string // EI, SN, TF, JP
  options: Array<{
    value: string
    text: string
  }>
}

// 模拟的题目数据（您可以根据需要扩展到 60 题）
const initialQuestions: Question[] = [
  {
    id: "q1",
    text: "在社交场合中，你更倾向于：",
    dimension: "EI",
    options: [
      { value: "E", text: "主动与他人交流，感到充满活力" },
      { value: "I", text: "安静观察，与少数人深入交谈" }
    ]
  },
  {
    id: "q2",
    text: "当面对问题时，你更关注：",
    dimension: "SN",
    options: [
      { value: "S", text: "具体的事实和细节" },
      { value: "N", text: "整体的模式和可能性" }
    ]
  },
  {
    id: "q3",
    text: "做决定时，你更依赖：",
    dimension: "TF",
    options: [
      { value: "T", text: "逻辑分析和客观标准" },
      { value: "F", text: "个人价值观和对他人的影响" }
    ]
  },
  {
    id: "q4",
    text: "在生活方式上，你更喜欢：",
    dimension: "JP",
    options: [
      { value: "J", text: "有计划、有组织地安排事务" },
      { value: "P", text: "保持灵活、随机应变" }
    ]
  },
  {
    id: "q5",
    text: "学习新知识时，你通常：",
    dimension: "EI",
    options: [
      { value: "E", text: "喜欢小组讨论和互动学习" },
      { value: "I", text: "偏好独自阅读和思考" }
    ]
  },
  {
    id: "q6",
    text: "描述事物时，你更注重：",
    dimension: "SN",
    options: [
      { value: "S", text: "实际的、可验证的信息" },
      { value: "N", text: "象征意义和深层含义" }
    ]
  },
  {
    id: "q7",
    text: "评价他人时，你认为更重要的是：",
    dimension: "TF",
    options: [
      { value: "T", text: "能力和效率" },
      { value: "F", text: "感受和动机" }
    ]
  },
  {
    id: "q8",
    text: "面对截止日期，你通常：",
    dimension: "JP",
    options: [
      { value: "J", text: "提前完成，避免最后匆忙" },
      { value: "P", text: "在压力下更能集中精力" }
    ]
  }
]

export default function MBTITestPage() {
  const router = useRouter()
  // 实际项目中，这些题目应该从 /api/mbti/questions 获取
  const [questions, setQuestions] = useState<Question[]>(initialQuestions)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [testStarted, setTestStarted] = useState(false)

  // 模拟加载题目或从 API 获取题目
  useEffect(() => {
    // 实际项目中，在这里调用 fetch('/api/mbti/questions') 获取题目
    setLoading(true)
    setTimeout(() => {
      // setQuestions(data.questions); // 如果是从 API 获取
      setLoading(false)
    }, 500)
  }, [])

  const handleAnswer = (questionId: string, answer: string) => {
    // 使用 setAnswers 记录答案
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
    
    // **已修复跳题问题：移除了自动跳到下一题的逻辑**
    // 用户需要手动点击“下一题”按钮前进
  }

  const handleSubmit = async () => {
    // ⚠️ 修复后的逻辑：如果当前题目已回答，就允许提交，
    // 但是在提交前仍然用这个检查来保证所有题目都被回答。
    if (Object.keys(answers).length < questions.length) {
      alert("请完成所有题目后再提交")
      return
    }

    setLoading(true)
    try {
      // 1. 调用后端 API 提交答案 (注释掉，使用本地模拟)
      // const res = await fetch('/api/mbti/submit', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ answers, test_type: 'standard' }),
      // });
      // const data = await res.json();
      
      // 模拟网络延迟
      await new Promise(resolve => setTimeout(resolve, 1000))

      // 2. 模拟本地计算（如果后端 API 不可用）
      const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 } as Record<string, number>
      Object.values(answers).forEach(answer => {
        if (answer in scores) {
          scores[answer]++
        }
      })

      const mbtiType = 
        (scores.E >= scores.I ? "E" : "I") +
        (scores.S >= scores.N ? "S" : "N") +
        (scores.T >= scores.F ? "T" : "F") +
        (scores.J >= scores.P ? "J" : "P")
      
      const resultType = mbtiType; // 实际应使用后端返回的 data.personality_type

      // 3. 跳转到结果页面
      router.push(`/results?type=${resultType}`)
    } catch (error) {
      console.error("提交失败:", error)
      alert("提交失败，请重试")
    } finally {
      setLoading(false)
    }
  }

  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0

  if (!testStarted) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl text-center text-gray-900">
              MBTI性格测试
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-6xl mb-4">🧠</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">准备好发现真实的自己了吗？</h2>
              <p className="text-gray-600 mb-6">
                本测试包含{questions.length}道题目，基于经典的MBTI性格类型理论。
                通过回答这些问题，我们将帮你识别出属于你的16种性格类型之一。
              </p>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="font-bold text-blue-800 mb-2">测试须知：</h3>
                <ul className="text-left text-blue-700 space-y-1">
                  <li>• 请根据第一直觉选择，不要过多思考</li>
                  <li>• 选择最符合你真实情况的选项</li>
                  <li>• 测试需要约5-10分钟完成</li>
                  <li>• 结果仅供参考，不作为专业诊断</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-center">
              <Button 
                size="lg" 
                onClick={() => setTestStarted(true)}
                className="px-8 py-3 text-lg"
                disabled={questions.length === 0} // 如果没有加载到题目，则禁用
              >
                开始测试
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (loading || questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gray-600">加载题目中...</p>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]

  // 添加安全检查，防止在 currentQ 为 undefined 时崩溃
  if (!currentQ) {
      return <div className="text-center p-10">未找到当前题目，请检查题目数组。</div>
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* 进度条 */}
      <div className="mb-8">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600">进度</span>
          <span className="font-medium">
            第 {currentQuestion + 1} 题 / 共 {questions.length} 题
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 当前题目 */}
      <Card className="mb-8 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">
            第 {currentQuestion + 1} 题
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">{currentQ.text}</h3>
            
            <RadioGroup 
              value={(answers[currentQ.id] as string)|| ""}
              onValueChange={(value: string) => handleAnswer(currentQ.id, value)}
              className="space-y-4"
            >
              {currentQ.options.map((option, index) => (
                <div 
                  key={option.value}
                  // 使用 onClick 确保点击整个区域都能触发 handleAnswer
                  className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-all ${
                    answers[currentQ.id] === option.value
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                  onClick={() => handleAnswer(currentQ.id, option.value)}
                >
                  {/* 隐藏 RadioGroupItem，通过外部 div 的 onClick 来驱动状态 */}
                  <RadioGroupItem value={option.value} id={`option-${index}`} className="hidden" /> 
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="flex-1 cursor-pointer text-gray-800 flex items-center"
                  >
                    <span className={`w-8 h-8 flex items-center justify-center rounded-full mr-3 text-white font-bold ${
                        index === 0 ? "bg-blue-600" : "bg-purple-600"
                      }`}>
                      {index === 0 ? "A" : "B"}
                    </span>
                    <span>{option.text}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* 维度说明 */}
          <div className="bg-gray-50 p-4 rounded-lg border">
            <p className="text-sm text-gray-600">
              <span className="font-medium">当前维度：</span>
              {currentQ.dimension === "EI" && "外向(E) vs 内向(I) - 你从哪里获得能量"}
              {currentQ.dimension === "SN" && "实感(S) vs 直觉(N) - 你如何获取信息"}
              {currentQ.dimension === "TF" && "思考(T) vs 情感(F) - 你如何做出决定"}
              {currentQ.dimension === "JP" && "判断(J) vs 知觉(P) - 你如何组织生活"}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* 导航按钮 */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
          disabled={currentQuestion === 0}
        >
          上一题
        </Button>

        {currentQuestion === questions.length - 1 ? (
          <Button 
            onClick={handleSubmit} 
            // 修复：只检查当前问题是否已回答，避免依赖异步更新的总数计数
            disabled={loading || !answers[currentQ.id]} 
            className="px-8 bg-green-600 hover:bg-green-700"
          >
            {loading ? "提交中..." : "完成测试"}
          </Button>
        ) : (
          <Button
            onClick={() => setCurrentQuestion(prev => prev + 1)}
            disabled={!answers[currentQ.id]}
            className="px-8"
          >
            下一题
          </Button>
        )}
      </div>

      {/* 已答题数显示 */}
      <div className="mt-6 text-center">
        <p className="text-gray-600">
          已答 **{Object.keys(answers).length}** / **{questions.length}** 题
        </p>
        {Object.keys(answers).length < questions.length && (
          <p className="text-sm text-orange-600 mt-1">
            请完成所有题目后提交
          </p>
        )}
      </div>
    </div>
  )
}