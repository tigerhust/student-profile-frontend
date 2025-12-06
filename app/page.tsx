import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          发现你的职业潜力
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          基于MBTI性格分析 + AI智能推荐，为你量身打造个性化学习发展路径
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg">
            <Link href="/mbti-test">开始免费测试</Link>
          </Button>
          <Button size="lg" variant="outline">
            <Link href="/login">登录账户</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-12">核心功能</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>MBTI专业评估</CardTitle>
              <CardDescription>基于科学问卷的性格分析</CardDescription>
            </CardHeader>
            <CardContent>
              <p>60道精心设计的题目，准确识别你的16种性格类型</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI职业推荐</CardTitle>
              <CardDescription>个性化职业匹配</CardDescription>
            </CardHeader>
            <CardContent>
              <p>结合你的学习路径、技能和性格，智能推荐最适合的职业方向</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>智能规划顾问</CardTitle>
              <CardDescription>7x24小时AI咨询</CardDescription>
            </CardHeader>
            <CardContent>
              <p>随时与AI顾问对话，获得学习路径和技能提升建议</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-12">使用流程</h2>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {[
            { step: '1', title: '注册登录', desc: '创建个人账户' },
            { step: '2', title: '完成测试', desc: '完成MBTI性格评估' },
            { step: '3', title: '查看报告', desc: '获取详细性格分析' },
            { step: '4', title: '职业规划', desc: '获得个性化建议' },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}