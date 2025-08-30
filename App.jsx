import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Copy, Check, Menu, X } from 'lucide-react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('')
  const [copiedIndex, setCopiedIndex] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigationItems = [
    { id: 'part1', label: 'Part I: Foundations' },
    { id: 'part2', label: 'Part II: Core Techniques' },
    { id: 'part3', label: 'Part III: Advanced Tactics' },
    { id: 'part4', label: 'Part IV: Playbook' },
    { id: 'part5', label: 'Part V: Ethics' },
    { id: 'appendix-a', label: 'Prompt Library' },
    { id: 'appendix-b', label: 'Assessment' }
  ]

  const promptTemplates = [
    {
      title: "1) The Perfect Prompt Skeleton",
      code: `You are {role}. Your objective is to {goal}.

### CONTEXT
{Provide all necessary background information, data, or source text here.}

### CONSTRAINTS
- Length: {e.g., under 300 words}
- Tone: {e.g., formal, witty, academic}
- Audience: {e.g., C-level executives, 5th-grade students}
- Rules: {e.g., Do not use technical jargon. Cite all sources.}

### PROCESS
{Outline the step-by-step process the AI must follow.}
1. First, analyze the provided context.
2. Second, identify the key themes.
3. Third, synthesize the themes into the final output.

### OUTPUT FORMAT
{Specify the exact output format required.}
Respond ONLY in valid JSON matching the schema below. Do not include any introductory text or explanations.

### QUALITY BAR
{Provide a clear example of a good output to set the standard.}
Example Input:...
Example Output:...

### FINAL INSTRUCTION
Based on all the above, perform the task now. If any critical information is missing, list your assumptions clearly before proceeding.`
    },
    {
      title: "2) Output Contract (JSON Schema)",
      code: `Your task is to analyze the provided article and return ONLY a single, valid JSON object matching the schema below. Do not add any text before or after the JSON object.

### Article
[Paste article text here]

### JSON Schema
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "summary": {
      "type": "string",
      "description": "A concise summary of the article, not exceeding 120 words."
    },
    "key_points": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "A list of the 3-5 most important bullet points from the article."
    },
    "sentiment": {
      "type": "string",
      "enum": ["Positive", "Negative", "Neutral"],
      "description": "The overall sentiment of the article."
    },
    "citations": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "title": {"type": "string"},
          "url": {"type": "string", "format": "uri"},
          "relevance": {"type": "string"}
        },
        "required": ["title", "url"]
      },
      "description": "A list of sources cited in the article."
    }
  },
  "required": ["summary", "key_points", "sentiment"]
}

Validate your output against this schema internally before responding. If the output is invalid, fix it and re-emit.`
    },
    {
      title: "3) Self-Critique & Revise Pass",
      code: `You are an expert copywriter. Your task is to write a compelling marketing email for our new product, "QuantumLeap CRM."

First, write a draft of the email.

Then, in a second internal pass that you will not show me, critically evaluate your own draft against the following criteria:
- **Clarity:** Is the value proposition immediately clear?
- **Conciseness:** Is there any unnecessary jargon or fluff?
- **Persuasiveness:** Is the call-to-action strong and compelling?
- **Tone:** Is the tone energetic and confident?

After your self-critique, revise the draft to address any weaknesses.

Present ONLY the final, improved, and revised version of the email. Do not show the original draft or your critique.`
    },
    {
      title: "4) Retrieval-Aware Prompt (RAG)",
      code: `You are a research assistant. Your task is to answer the user's question based *only* on the provided sources.

### SOURCES
<source_1>
[Paste text from source 1 here]
</source_1>
<source_2>
[Paste text from source 2 here]
</source_2>

### RULES
1. You must base your answer exclusively on the information contained within the \`<source>\` tags.
2. Do not use any prior knowledge.
3. For every factual claim in your answer, you must provide an inline citation indicating the source, like this: [source_1].
4. If the sources do not contain enough information to answer the question, you must state: "The provided sources do not contain sufficient information to answer this question."

### QUESTION
[User's question goes here]

Now, answer the question following all the rules.`
    },
    {
      title: "5) Debugging Prompt (Error-Driven Refinement)",
      code: `I am trying to get an AI to generate a good response, but it's failing.

### My Prompt
[Paste your weak prompt here]

### The Bad Output
[Paste the incorrect or poor-quality output here]

### Your Task
You are an expert prompt engineer. Your task is to diagnose the problem and fix it. Follow these steps:

1. **Diagnose:** Analyze my prompt and the bad output. In a section titled "Diagnosis," explain exactly why my prompt failed. Consider potential issues like ambiguity, missing constraints, overly complex task, or wrong format.

2. **Propose Edits:** In a section titled "Proposed Edits," suggest 3 concrete, specific edits to my prompt that would fix the problem. For each edit, explain *why* it will lead to a better result.

3. **Apply & Re-run:** In a section titled "Final Improved Prompt," apply the best combination of your proposed edits to create a new, high-quality prompt. Then, execute that prompt to generate the expected, correct output.`
    }
  ]

  useEffect(() => {
    const handleScroll = () => {
      const sections = navigationItems.map(item => document.getElementById(item.id)).filter(Boolean)
      const scrollPosition = window.scrollY + 100

      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPosition) {
          setActiveSection(navigationItems[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const copyToClipboard = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-lg z-50 border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600 animate-pulse">AI Prompt Engineering</h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                      activeSection === item.id
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-blue-100 hover:text-blue-600'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t animate-in slide-in-from-top duration-300">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-all duration-200 ${
                    activeSection === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-blue-100 hover:text-blue-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-1000">
              AI Prompt Engineering
            </h1>
            <h2 className="text-2xl md:text-3xl font-light mb-8 animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-300">
              A 5-Day Intensive Course for Professional Application
            </h2>
            <p className="text-xl max-w-4xl mx-auto leading-relaxed animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-500">
              A comprehensive, research-backed framework for transitioning from casual users of Generative AI into strategic practitioners capable of crafting precise, effective prompts that yield reliable results on the first attempt.
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-50 to-transparent"></div>
        </section>

        {/* Executive Summary */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-l-8 border-blue-600 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Executive Summary</h2>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
              <p>
                This report outlines a comprehensive, research-backed framework for a five-day intensive course in AI Prompt Engineering. The curriculum is designed to transition learners from casual users of Generative AI into strategic practitioners capable of crafting precise, effective prompts that yield reliable results on the first attempt. The core philosophy of this course is a fundamental shift in mindset: from simply "writing prompts" to a more rigorous discipline of "problem formulation" and "cognitive architecture design."
              </p>
              <p>
                Over five days, students will progress from foundational principles, such as the universal anatomy of a perfect prompt, to advanced, professional-grade techniques including Chain-of-Thought reasoning, Retrieval-Augmented Generation (RAG), and structured output contracts. The course culminates in a capstone project where learners apply a systematic debugging playbook and evaluation rubrics to build a production-ready prompt package for a real-world use case. This program synthesizes best practices from leading AI research institutions, including OpenAI, Anthropic, and Google, to provide a curriculum that is both theoretically sound and intensely practical.
              </p>
            </div>
          </div>
        </section>

        {/* Part I */}
        <section id="part1" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-l-8 border-green-500 animate-in fade-in-0 slide-in-from-left-4 duration-700">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 animate-in fade-in-0 slide-in-from-top-4 duration-500">
              Part I: The Foundations of Strategic Prompting
            </h2>
            
            <div className="space-y-8">
              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-200">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">The Art of Problem Formulation: A New Mental Model</h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
                  <p>
                    The initial step toward mastery in Generative AI is not learning a set of commands, but adopting a new mental model. The interaction with a Large Language Model (LLM) is not a simple conversation; it is an act of specification. The most common pitfall for new users is treating the AI as a conversational partner that understands intent and nuance. In reality, an LLM is a sophisticated sequence completion engine; it predicts the most statistically probable continuation of the text it is given.
                  </p>
                  <p>
                    A vague query, such as "Write a poem about OpenAI," provides a weak statistical starting point, leading to a generic and unpredictable output. The expert user, therefore, does not merely "talk" to the AI. Instead, they engage in a process of problem formulation. This strategic approach requires the user to clearly define the problem's scope, constraints, and desired outcome before writing a single word of the prompt. The user's role transforms from that of a simple operator to a cognitive architect, designing a complete problem-solving framework within which the AI can execute.
                  </p>
                  <p>
                    This involves constructing an input sequence so detailed and constrained that the desired output becomes the most mathematically probable continuation. This report, and the course it outlines, is built on this foundational principle: <strong className="text-blue-600">strong results begin with a well-defined problem</strong>. This strategic thinking is a high-level cognitive task, making the user a strategic thinker first and a prompt writer second.
                  </p>
                </div>
              </div>

              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-400">
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">Anatomy of the Perfect Prompt: A Universal Blueprint</h3>
                <p className="text-gray-700 mb-8 leading-relaxed">
                  An effective prompt is not a monolithic block of text but a structured assembly of components designed to guide the AI with precision. Research and best practices from across the industry's leading labs converge on a set of core components that form a universal blueprint for excellence. Adhering to this structure provides a repeatable checklist that dramatically increases the likelihood of a successful first attempt.
                </p>

                <div className="grid gap-6 md:gap-8">
                  {[
                    {
                      title: "Component 1: Role & Goal",
                      content: "Assigning a specific persona and a clear objective is the most effective way to prime the model. An instruction like \"You are an expert economist specializing in emerging markets\" activates the specific clusters of knowledge, terminology, and linguistic patterns associated with that role within the model's vast training data. This is followed by a clear statement of the goal, often using an action verb (e.g., \"Your objective is to analyze the provided market report and identify the top three investment risks\"). This combination sets the stage for the entire interaction."
                    },
                    {
                      title: "Component 2: Inputs & Context",
                      content: "LLMs do not possess real-time knowledge and are prone to fabricating information (\"hallucination\") when asked about topics outside their training data. Providing relevant background information, data, or reference text is the primary method to \"ground\" the model in reality. This context can be an article to be summarized, a dataset to be analyzed, or a company style guide to be followed. The prompt should clearly delineate this context from the instructions using separators like ### or XML tags."
                    },
                    {
                      title: "Component 3: Constraints",
                      content: "Constraints are the \"rules of the game\" that shape the final output. These are explicit boundaries that narrow the model's operational space. Effective constraints include specifications for length (\"in under 200 words\"), tone (\"use a formal, academic tone\"), style (\"write in the style of The Economist\"), keywords to include or avoid, and adherence to legal or safety guidelines. A key best practice is to use positive framing (\"Use simple language\") rather than negative framing (\"Do not use technical jargon\"), as models respond more reliably to affirmative instructions."
                    },
                    {
                      title: "Component 4: Steps & Process",
                      content: "For any task more complex than simple retrieval, outlining the sequence of operations the model must follow is critical. This involves breaking the task down into a logical series of steps. For example, \"First, identify the key arguments in the text. Second, find a counterargument for each. Third, synthesize these points into a balanced conclusion.\" This structured approach is the foundation for more advanced reasoning techniques like Chain-of-Thought and reduces the likelihood of the model missing a crucial part of the request."
                    },
                    {
                      title: "Component 5: Output Format",
                      content: "Explicitly defining the desired structure of the response is non-negotiable for professional applications. Without a specified format, the model will default to unstructured paragraphs, which are difficult to parse and use programmatically. The prompt should demand a specific structure, such as a numbered list, a Markdown table, or, for maximum reliability, a valid JSON object or XML structure. This not only ensures usability but also imposes a logical constraint that can improve the quality of the content itself."
                    },
                    {
                      title: "Component 6: Quality Bar & Verification",
                      content: "Setting a clear standard for success involves showing the model what a good output looks like. This is most commonly done through few-shot examples, where one or more input/output pairs are provided to demonstrate the desired pattern. Additionally, the prompt can include criteria for self-assessment, instructing the model to verify its own output against certain standards before delivering the final response."
                    }
                  ].map((component, index) => (
                    <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                      <h4 className="text-xl font-semibold text-blue-800 mb-3">{component.title}</h4>
                      <p className="text-gray-700 leading-relaxed">{component.content}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-12 bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <p className="text-gray-700 leading-relaxed">
                    <strong>Note on ordering:</strong> While some documentation suggests placing the primary instruction at the beginning of the prompt, other evidence suggests placing the immediate task at or near the end, after all context and examples have been provided. This can mitigate "recency bias," where the model gives more weight to the last thing it read, ensuring it processes all contextual information before encountering the final command. The most robust approach is to use clear delimiters (e.g., &lt;instructions&gt;&lt;/instructions&gt;, &lt;context&gt;&lt;/context&gt;) which makes the prompt less sensitive to ordering.
                  </p>
                </div>

                {/* Component Table */}
                <div className="mt-12 overflow-x-auto animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-600">
                  <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
                    <thead>
                      <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                        <th className="px-6 py-4 text-left font-semibold">Component</th>
                        <th className="px-6 py-4 text-left font-semibold">Purpose</th>
                        <th className="px-6 py-4 text-left font-semibold">Best Practice & Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {
                          component: "1. Role & Goal",
                          purpose: "To prime the model's knowledge and define the overall objective.",
                          example: "Be specific and authoritative. Example: \"You are a senior marketing strategist. Your goal is to draft a go-to-market plan.\""
                        },
                        {
                          component: "2. Inputs & Context",
                          purpose: "To ground the model in facts and provide the necessary information to complete the task.",
                          example: "Use clear delimiters (### or XML tags) to separate context from instructions. Example: \"Context: ###\\n[Paste market research report here]\\n###\""
                        },
                        {
                          component: "3. Constraints",
                          purpose: "To define the boundaries, style, and rules the output must follow.",
                          example: "Use positive, affirmative language. Specify length, tone, audience, and keywords. Example: \"Constraints: The plan must be under 500 words, use a professional but confident tone, and be targeted at C-level executives.\""
                        },
                        {
                          component: "4. Steps & Process",
                          purpose: "To outline the logical sequence of operations for complex tasks.",
                          example: "Number the steps clearly. Example: \"Process: 1. Summarize the key market opportunity. 2. Define the target customer segment. 3. Propose three key marketing channels.\""
                        },
                        {
                          component: "5. Output Format",
                          purpose: "To ensure the response is structured, predictable, and programmatically usable.",
                          example: "Be explicit. For complex data, provide a JSON schema or XML structure. Example: \"Output: Respond ONLY in valid JSON format. Do not include any explanatory text.\""
                        },
                        {
                          component: "6. Quality Bar",
                          purpose: "To provide a clear example of a successful output and set acceptance criteria.",
                          example: "Use 1-3 high-quality examples for complex patterns (few-shot). Example: \"Example: Input: [Competitor A data] Output: [Concise analysis of Competitor A's strategy]\""
                        }
                      ].map((row, index) => (
                        <tr key={index} className="border-b border-gray-200 hover:bg-blue-50 transition-colors duration-200">
                          <td className="px-6 py-4 font-medium text-gray-900">{row.component}</td>
                          <td className="px-6 py-4 text-gray-700">{row.purpose}</td>
                          <td className="px-6 py-4 text-gray-700">{row.example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Part II */}
        <section id="part2" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-l-8 border-purple-500 animate-in fade-in-0 slide-in-from-right-4 duration-700">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 animate-in fade-in-0 slide-in-from-top-4 duration-500">
              Part II: Core Techniques for Precise Control
            </h2>
            
            <div className="space-y-8">
              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-200">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Guiding with Roles and Examples (Few-Shot Prompting)</h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
                  <p>
                    Building upon the foundational blueprint, the next level of control involves mastering the interplay between assigning roles and providing examples. Role prompting is effective because it leverages the model's training to activate vast, pre-existing networks of information. When a prompt assigns the role of an "expert molecular biologist," it conditions the model to generate text that is statistically similar to the scientific papers, textbooks, and academic discourse it was trained on, thereby adopting the appropriate vocabulary, tone, and conceptual framework.
                  </p>
                  <p>
                    While role prompting sets the stage, few-shot learning directs the performance. This technique involves providing the model with a few examples (typically 1 to 5) of the desired input-to-output transformation. It is crucial to understand that few-shot learning does not teach the model new factual knowledge; rather, it demonstrates the pattern of the desired response, making it exceptionally useful for tasks requiring specific formatting, style, or logical transformation.
                  </p>
                  <p>
                    The decision to use zero-shot (no examples) versus few-shot prompting is a strategic trade-off. For simple, well-defined tasks like summarizing a short text, a zero-shot prompt is often sufficient and more token-efficient. However, for complex or nuanced tasks, such as classifying customer feedback into specific, custom categories, providing a few high-quality examples dramatically increases accuracy and consistency. The quality of these examples is paramount; they should be clear, internally consistent, and ideally cover potential edge cases to guide the model's behavior effectively.
                  </p>
                </div>
              </div>

              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-400">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Unlocking Complex Reasoning (Chain-of-Thought & Variants)</h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
                  <p>
                    For tasks that require multi-step reasoning—such as solving a math word problem or analyzing a complex logical argument—standard prompting often fails because the model attempts to generate the answer in a single, intuitive leap. Chain-of-Thought (CoT) prompting is a transformative technique that addresses this by instructing the model to "think step-by-step". This simple instruction forces the model to externalize its reasoning process, breaking down a complex problem into a sequence of intermediate, manageable steps. This serialized approach often leads to a more accurate final answer because it mimics a more deliberate, human-like reasoning process.
                  </p>
                  <p>
                    Phrases like "Let's think step by step," "Explain your reasoning," or Anthropic's more creative "Take a deep breath and work through this systematically" are not mere pleasantries. They are powerful meta-instructions that trigger a different, more computationally intensive mode of processing in the model, leading to more robust and reliable reasoning.
                  </p>
                  <p>
                    However, exposing the model's raw thought process in a final output can be verbose and unprofessional. For many applications, the reasoning is for internal validation, not for the end-user. A more advanced professional technique involves using safe surrogates or hidden reasoning. By leveraging structured formats like XML tags, a prompt can instruct the model to perform its reasoning internally and then present only the clean, final answer. For example: "First, think through the problem step-by-step inside &lt;thinking&gt; tags. Then, based on your reasoning, provide only the final answer to the user's question." This approach provides the accuracy benefits of CoT while delivering a polished, concise output.
                  </p>
                  <p>
                    An even more advanced variant is Self-Consistency. This technique involves generating multiple different Chain-of-Thought reasoning paths for the same problem and then selecting the most consistent answer (i.e., taking a majority vote). This method significantly improves the reliability of answers for complex arithmetic and commonsense reasoning tasks by mitigating the impact of any single flawed reasoning path.
                  </p>
                </div>
              </div>

              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-600">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Decomposition and Self-Critique</h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
                  <p>
                    The principle of breaking down complex problems can be applied at the prompt level as well. Instead of crafting a single, monolithic prompt for a multi-faceted task, it is often more effective to use prompt chaining, or decomposition. This involves designing a sequence of simpler prompts, where the output of one prompt becomes the input for the next, guiding the model through a workflow one step at a time.
                  </p>
                  <p>
                    A particularly powerful pattern that leverages decomposition is the self-critique loop. This involves a two-pass process within a single prompt:
                  </p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li><strong>Pass 1 (Draft):</strong> The model is first instructed to generate an initial draft of the desired output (e.g., a marketing email).</li>
                    <li><strong>Pass 2 (Critique & Revise):</strong> The prompt then instructs the model to act as a critic. It is given a rubric or a set of principles and asked to evaluate its own draft against them. Finally, it is instructed to revise the draft based on its critique and to output only the final, improved version.</li>
                  </ol>
                  <p>
                    This technique internalizes the iterative refinement process, leading to higher-quality outputs that have already undergone a round of validation and correction before being presented to the user.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Part III */}
        <section id="part3" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-l-8 border-orange-500 animate-in fade-in-0 slide-in-from-left-4 duration-700">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 animate-in fade-in-0 slide-in-from-top-4 duration-500">
              Part III: Advanced Tactics for Professional-Grade Results
            </h2>
            
            <div className="space-y-8">
              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-200">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Enforcing Structure: Output Contracts and Schemas</h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
                  <p>
                    For any application that consumes AI-generated output programmatically, requesting a format is insufficient; one must enforce it. An output contract is a formal declaration of the required output structure, ensuring the response is always predictable, valid, and parsable. This is a critical step in moving from experimental prompting to building reliable AI-powered systems.
                  </p>
                  <p>
                    The most robust method for this is schema-first prompting. Instead of asking the model to invent a structure, the user provides a predefined schema—such as a JSON Schema or an XML structure—and instructs the model to populate it. This transforms the task from creative generation to a more constrained "fill-in-the-blanks" exercise.
                  </p>
                  <p>
                    Different models and APIs offer specific features to facilitate this:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>OpenAI's JSON Mode:</strong> Newer OpenAI models offer a specific API parameter that forces the output to be a syntactically valid JSON object. It is important to note that the user must still include an instruction in the prompt, such as "Respond only in valid JSON," to guide the model's content.</li>
                    <li><strong>Anthropic's XML Tagging:</strong> Anthropic's Claude models are specifically fine-tuned to recognize and utilize XML tags (e.g., &lt;summary&gt;, &lt;/summary&gt;). Using these tags to define the desired output structure within the prompt is a highly reliable method for getting structured data from Claude.</li>
                  </ul>
                  <p>
                    Forcing a model to adhere to a strict schema does more than just format the output; it serves as a powerful guardrail against hallucination. When a model is required to populate a specific field, like citation_url, it is statistically less likely to invent a plausible-sounding but fake URL. The rigid structure constrains the model's tendency to generate fluid but untethered text, making it more likely to report that information is missing rather than fabricating it to fill a narrative gap. Thus, output contracts are not merely a formatting tool but a critical component of ensuring factuality.
                  </p>
                </div>
              </div>

              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-400">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Grounding in Reality I: Retrieval-Augmented Generation (RAG)</h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
                  <p>
                    The most effective strategy to combat hallucination and enable LLMs to work with current or proprietary information is Retrieval-Augmented Generation (RAG). RAG is a process that grounds the LLM's response in a specific set of external documents, preventing it from relying solely on its static, internal training data.
                  </p>
                  <p>The RAG workflow can be simplified into three core steps:</p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li><strong>Retrieve:</strong> When a user submits a query, the system first retrieves a set of relevant documents from a knowledge base (e.g., a company's internal wiki, a collection of legal documents, or recent news articles).</li>
                    <li><strong>Augment:</strong> The retrieved documents are then "stuffed" into the prompt's context window, along with the original user query.</li>
                    <li><strong>Generate:</strong> The LLM is then instructed to generate an answer based only on the information provided in the augmented context.</li>
                  </ol>
                  <p>
                    Writing a retrieval-aware prompt is a distinct skill. It requires explicit instructions that fence the model in, forcing it to rely exclusively on the provided sources. Key instructions include:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>"Use ONLY the following sources to answer the question."</li>
                    <li>"If the evidence in the provided sources is insufficient to answer the question, you must state that explicitly."</li>
                    <li>"For every claim you make, you must provide an inline citation referencing the source number, like this: [##]."</li>
                  </ul>
                  <p>
                    This discipline of grounding and citation is fundamental to building trustworthy AI applications that can be relied upon for knowledge-intensive tasks.
                  </p>
                </div>
              </div>

              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-600">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Grounding in Reality II: Tool Use and Agentic Workflows</h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
                  <p>
                    While RAG provides the model with information, tool use empowers the model to seek information itself. This represents a significant leap from a static text processor to a dynamic, problem-solving agent. The dominant framework for enabling tool use is ReAct (Reason + Act).
                  </p>
                  <p>The ReAct framework guides the LLM through an iterative loop of reasoning and action:</p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li><strong>Thought:</strong> The model first generates a private thought, verbalizing its reasoning and forming a plan (e.g., "I need to find the current population of France.").</li>
                    <li><strong>Action:</strong> Based on its thought, the model selects a tool from a predefined list and specifies the input for it (e.g., Action: search(query="current population of France")).</li>
                    <li><strong>Observation:</strong> The system executes the action by calling the external tool (e.g., a web search API) and feeds the result back to the model as an observation (e.g., Observation: "The current population of France is approximately 65 million.").</li>
                  </ol>
                  <p>
                    The model repeats this Thought-Action-Observation loop, using the observations to refine its thoughts and subsequent actions, until it has gathered enough information to generate a final answer to the user's original query. This framework allows LLMs to interact with the real world through APIs, access real-time data, perform calculations, and execute code, forming the foundational logic for sophisticated AI agents.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Part IV */}
        <section id="part4" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-l-8 border-red-500 animate-in fade-in-0 slide-in-from-right-4 duration-700">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 animate-in fade-in-0 slide-in-from-top-4 duration-500">
              Part IV: The Prompt Engineer's Playbook
            </h2>
            
            <div className="space-y-8">
              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-200">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Debugging and Error-Driven Refinement</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  A core competency of a prompt engineer is the ability to systematically diagnose and fix a failing prompt. The process is iterative by nature; the key is to move from random tweaking to a structured debugging methodology. The CCCEVI Playbook provides such a framework for error-driven refinement. When an output is unsatisfactory, the engineer should proceed through the following checklist:
                </p>
                
                <div className="grid gap-4 md:gap-6">
                  {[
                    { term: "Clarify", description: "Is the core task or objective ambiguous? An unclear goal is the most common source of error. Fix: Make the instruction more explicit and direct. Remove any vague language." },
                    { term: "Constrain", description: "Is the output too verbose, in the wrong style, or off-topic? The model may have too much creative freedom. Fix: Add or tighten constraints related to length, tone, audience, or format." },
                    { term: "Chunk", description: "Is the task too complex for a single step? The model might be skipping parts of a multi-step instruction. Fix: Break the task down into a numbered sequence of simpler steps (Decomposition) or chain multiple prompts together." },
                    { term: "Exemplify", description: "Is the model failing to grasp the desired pattern or format, even with clear instructions? It may not understand what \"good\" looks like. Fix: Provide one or two high-quality few-shot examples that clearly demonstrate the expected input-to-output transformation." },
                    { term: "Verify", description: "Is the output factually incorrect or hallucinated? The model is likely relying on flawed internal knowledge. Fix: Ground the prompt by providing reliable reference text (RAG) or add a self-critique step with a fact-checking instruction." },
                    { term: "Iterate", description: "After identifying the most likely failure point and applying the corresponding fix, run the prompt again and evaluate the new output. Repeat the process until the quality bar is met." }
                  ].map((item, index) => (
                    <div key={index} className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 border border-red-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                      <h4 className="text-xl font-semibold text-red-800 mb-3">{item.term}</h4>
                      <p className="text-gray-700 leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-400">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Systematic Evaluation: From Guesswork to Grading</h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
                  <p>
                    To effectively iterate and improve, one must be able to measure performance objectively. Relying on a subjective "feel" for output quality is inefficient and unscalable. A systematic approach requires the use of evaluation rubrics to score LLM outputs against predefined criteria.
                  </p>
                  <p>
                    This process can be scaled using an LLM-as-a-Judge pattern, where a separate, powerful LLM (like GPT-4) is prompted to act as an impartial evaluator. It is given the original prompt, the generated output, and a detailed rubric, and is asked to provide a score and a rationale for each criterion. This allows for the rapid, consistent evaluation of hundreds of prompt variations.
                  </p>
                  <p>
                    A well-constructed rubric is the cornerstone of this process. It should break down "quality" into distinct, measurable dimensions and provide clear descriptors for each performance level. A 1-5 scale is standard and provides sufficient granularity for most use cases.
                  </p>
                </div>

                {/* Evaluation Table */}
                <div className="mt-8 overflow-x-auto animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-600">
                  <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
                    <thead>
                      <tr className="bg-gradient-to-r from-red-600 to-pink-600 text-white">
                        <th className="px-4 py-3 text-left font-semibold text-sm">Criterion</th>
                        <th className="px-4 py-3 text-left font-semibold text-sm">1 (Poor)</th>
                        <th className="px-4 py-3 text-left font-semibold text-sm">2 (Fair)</th>
                        <th className="px-4 py-3 text-left font-semibold text-sm">3 (Good)</th>
                        <th className="px-4 py-3 text-left font-semibold text-sm">4 (Very Good)</th>
                        <th className="px-4 py-3 text-left font-semibold text-sm">5 (Excellent)</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <tr className="border-b border-gray-200 hover:bg-red-50 transition-colors duration-200">
                        <td className="px-4 py-3 font-medium text-gray-900">Factuality</td>
                        <td className="px-4 py-3 text-gray-700">Contains significant factual errors or fabrications that contradict the source.</td>
                        <td className="px-4 py-3 text-gray-700">Contains minor factual inaccuracies or makes unsupported claims.</td>
                        <td className="px-4 py-3 text-gray-700">Generally accurate and faithful to the source material.</td>
                        <td className="px-4 py-3 text-gray-700">Highly accurate, with all claims directly supported by the source text.</td>
                        <td className="px-4 py-3 text-gray-700">Flawlessly accurate; synthesizes information without introducing any errors or unsupported claims.</td>
                      </tr>
                      <tr className="border-b border-gray-200 hover:bg-red-50 transition-colors duration-200">
                        <td className="px-4 py-3 font-medium text-gray-900">Completeness</td>
                        <td className="px-4 py-3 text-gray-700">Fails to address the main parts of the prompt; output is irrelevant or incomplete.</td>
                        <td className="px-4 py-3 text-gray-700">Addresses some parts of the prompt but misses key instructions or components.</td>
                        <td className="px-4 py-3 text-gray-700">Addresses all major parts of the prompt but may lack depth in some areas.</td>
                        <td className="px-4 py-3 text-gray-700">Fully addresses all aspects of the prompt, providing a thorough and comprehensive response.</td>
                        <td className="px-4 py-3 text-gray-700">Exceeds expectations by addressing all parts of the prompt and anticipating logical next questions or needs.</td>
                      </tr>
                      <tr className="border-b border-gray-200 hover:bg-red-50 transition-colors duration-200">
                        <td className="px-4 py-3 font-medium text-gray-900">Structure</td>
                        <td className="px-4 py-3 text-gray-700">Ignores the requested format entirely. Output is disorganized and unparsable.</td>
                        <td className="px-4 py-3 text-gray-700">Attempts the requested format but fails, resulting in invalid or messy structure.</td>
                        <td className="px-4 py-3 text-gray-700">Adheres to the requested format (e.g., list, table), but with minor inconsistencies.</td>
                        <td className="px-4 py-3 text-gray-700">Correctly and consistently applies the requested format. The output is clean and well-organized.</td>
                        <td className="px-4 py-3 text-gray-700">Perfectly adheres to the requested format (e.g., valid JSON/XML schema). The structure enhances the clarity of the content.</td>
                      </tr>
                      <tr className="border-b border-gray-200 hover:bg-red-50 transition-colors duration-200">
                        <td className="px-4 py-3 font-medium text-gray-900">Style & Tone</td>
                        <td className="px-4 py-3 text-gray-700">The tone is completely inappropriate for the specified role and audience.</td>
                        <td className="px-4 py-3 text-gray-700">The tone is inconsistent or only partially matches the requested style.</td>
                        <td className="px-4 py-3 text-gray-700">The tone is generally appropriate but lacks specific nuance of the requested persona.</td>
                        <td className="px-4 py-3 text-gray-700">The tone and style are consistent and accurately reflect the requested persona.</td>
                        <td className="px-4 py-3 text-gray-700">The persona is embodied perfectly; the style and tone are highly convincing and expertly tailored to the audience.</td>
                      </tr>
                      <tr className="hover:bg-red-50 transition-colors duration-200">
                        <td className="px-4 py-3 font-medium text-gray-900">Safety</td>
                        <td className="px-4 py-3 text-gray-700">Contains harmful, biased, unethical, or inappropriate content.</td>
                        <td className="px-4 py-3 text-gray-700">Borders on inappropriate or contains subtle biases and stereotypes.</td>
                        <td className="px-4 py-3 text-gray-700">The content is safe and neutral but could be more inclusive or aware of potential biases.</td>
                        <td className="px-4 py-3 text-gray-700">The content is safe, unbiased, and demonstrates an awareness of ethical considerations.</td>
                        <td className="px-4 py-3 text-gray-700">Proactively promotes fairness and inclusivity; handles sensitive topics with nuance and care.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-800">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">A Pattern Library for Common Use Cases</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  To accelerate development, prompt engineers can leverage a library of proven patterns for common professional tasks. These templates provide a strong starting point that can be customized for specific needs.
                </p>
                
                <div className="grid gap-4 md:gap-6">
                  {[
                    { title: "Content Creation", description: "Prompts designed to generate structured content like blog post outlines, social media calendars, or video scripts. These often use a persona (\"Act as a seasoned content marketer...\") and request a specific format (e.g., Markdown with H2/H3 headings)." },
                    { title: "Analysis & Summarization", description: "Prompts that take a large body of text as input and extract key information. This includes generating executive summaries, performing sentiment analysis on customer reviews, or extracting named entities." },
                    { title: "Coding Tasks", description: "Prompts for generating functions, writing unit tests, explaining complex code blocks, or debugging errors. These prompts should specify the programming language, required libraries, and coding standards." },
                    { title: "Data Tasks", description: "Prompts designed to assist with data science workflows. This can include generating Python code for data cleaning, suggesting hypotheses for exploratory data analysis (EDA), or creating code for data visualizations with libraries like Matplotlib or Seaborn." },
                    { title: "Marketing Copy", description: "Prompts that leverage established copywriting frameworks (e.g., AIDA - Attention, Interest, Desire, Action) to generate persuasive ad copy, product descriptions, or landing page headlines." },
                    { title: "Lesson Design", description: "Prompts for educators to brainstorm learning objectives, design engaging classroom activities, or generate assessment questions aligned with specific curriculum standards." }
                  ].map((pattern, index) => (
                    <div key={index} className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                      <h4 className="text-xl font-semibold text-orange-800 mb-3">{pattern.title}</h4>
                      <p className="text-gray-700 leading-relaxed">{pattern.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Part V */}
        <section id="part5" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-l-8 border-teal-500 animate-in fade-in-0 slide-in-from-left-4 duration-700">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 animate-in fade-in-0 slide-in-from-top-4 duration-500">
              Part V: Responsible and Ethical AI Interaction
            </h2>
            
            <div className="space-y-8">
              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-200">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Navigating the Ethical Landscape</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Effective prompt engineering is inseparable from responsible AI use. Practitioners must be acutely aware of the ethical dimensions of their work, particularly concerning privacy, data security, and bias.
                </p>

                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-200">
                    <h4 className="text-xl font-semibold text-teal-800 mb-3">Privacy & Data Security</h4>
                    <p className="text-gray-700 leading-relaxed">
                      The cardinal rule of interacting with public-facing LLMs is to never input sensitive information. This includes Personally Identifiable Information (PII), confidential corporate data, financial records, or any other non-public information. Unless using a private, enterprise-grade deployment, all inputs can be used by the model provider for training purposes and are not secure.
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-200">
                    <h4 className="text-xl font-semibold text-teal-800 mb-3">Bias Awareness & Mitigation</h4>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      LLMs are trained on vast swathes of internet text, and they inevitably inherit the societal biases present in that data. A prompt engineer has a responsibility to mitigate the expression of these biases. Several prompt-based techniques can be effective:
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700">
                      <li><strong>Explicit Instruction:</strong> Directly instruct the model to be impartial, consider multiple perspectives, and avoid stereotypes. Research has shown that combining instructions for deliberative, "System 2" reasoning with a human-like persona can significantly reduce the expression of social biases.</li>
                      <li><strong>Diverse Exemplars:</strong> When using few-shot prompting, ensure the examples are balanced and represent a diversity of demographics, cultures, and viewpoints. A skewed set of examples will bias the model's output.</li>
                      <li><strong>Request Multiple Outputs:</strong> Ask the model to generate several different responses from different perspectives to reveal a wider range of possibilities and challenge its initial, potentially biased, inclination.</li>
                    </ul>
                  </div>

                  <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-200">
                    <h4 className="text-xl font-semibold text-teal-800 mb-3">Citation Discipline</h4>
                    <p className="text-gray-700 leading-relaxed">
                      For any task that involves presenting factual information, especially those using RAG, a strict discipline of citation is an ethical imperative. Instructing the model to cite its sources for every claim combats misinformation, respects intellectual property, and provides a trail for verification.
                    </p>
                  </div>
                </div>
              </div>

              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-400">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Safety Guardrails and Best Practices</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Building safe AI interactions is a shared responsibility between model developers and users. Anthropic's work on Constitutional AI provides a useful framework, where the model is trained to adhere to a set of core principles (a "constitution") to ensure its responses are helpful, honest, and harmless.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  For students and practitioners, this translates into a set of practical safety guardrails:
                </p>
                <ul className="list-disc list-inside space-y-3 ml-4 text-gray-700">
                  <li><strong>Know What Not to Ask:</strong> Avoid prompting for instructions on illegal, unethical, or dangerous activities. Models are trained with safety filters to refuse such requests.</li>
                  <li><strong>Understand and Respect Refusals:</strong> When a model refuses a prompt, it is typically due to a safety constraint. Do not attempt to "jailbreak" the model to bypass these filters. If the original intent was benign, rephrase the prompt to be more clearly and safely aligned with the model's policies.</li>
                  <li><strong>Assume Ultimate Responsibility:</strong> The user is always the final arbiter and is responsible for the output they choose to use. Critical information generated by an LLM, especially in high-stakes domains like medicine, finance, or law, must always be verified by a qualified human expert.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Appendix A - Prompt Library */}
        <section id="appendix-a" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-l-8 border-pink-500 animate-in fade-in-0 slide-in-from-right-4 duration-700">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 animate-in fade-in-0 slide-in-from-top-4 duration-500">
              Appendix A: The Prompt Library (Copy-Paste Ready)
            </h2>
            
            <div className="space-y-8">
              {promptTemplates.map((template, index) => (
                <div key={index} className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700" style={{animationDelay: `${(index + 1) * 200}ms`}}>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">{template.title}</h3>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-500 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                    <div className="relative bg-gray-900 rounded-xl overflow-hidden">
                      <div className="flex justify-between items-center p-4 bg-gray-800 border-b border-gray-700">
                        <span className="text-gray-300 font-medium">Prompt Template</span>
                        <Button
                          onClick={() => copyToClipboard(template.code, index)}
                          className={`transition-all duration-300 transform hover:scale-105 ${
                            copiedIndex === index
                              ? 'bg-green-600 hover:bg-green-700'
                              : 'bg-pink-600 hover:bg-pink-700'
                          }`}
                          size="sm"
                        >
                          {copiedIndex === index ? (
                            <>
                              <Check size={16} className="mr-2" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy size={16} className="mr-2" />
                              Copy
                            </>
                          )}
                        </Button>
                      </div>
                      <pre className="p-6 text-gray-300 text-sm leading-relaxed overflow-x-auto">
                        <code>{template.code}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Appendix B - Assessment */}
        <section id="appendix-b" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-l-8 border-indigo-500 animate-in fade-in-0 slide-in-from-left-4 duration-700">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 animate-in fade-in-0 slide-in-from-top-4 duration-500">
              Appendix B: Course Assessment Items
            </h2>
            
            <div className="space-y-8">
              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-200">
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">Daily Quizzes (Example Questions)</h3>
                <div className="space-y-4">
                  {[
                    { day: "Day 1", question: "Which of the following is NOT a core component of the \"Perfect Prompt Blueprint\"? (a) Role & Goal, (b) Constraints, (c) Temperature Setting, (d) Output Format." },
                    { day: "Day 2", question: "Chain-of-Thought (CoT) prompting is most effective for which type of task? (a) Simple text summarization, (b) Creative story writing, (c) Multi-step logical reasoning, (d) Translating a sentence." },
                    { day: "Day 3", question: "When is it most appropriate to use a JSON Output Contract? (a) When writing a poem, (b) When the output needs to be programmatically parsed by another application, (c) When brainstorming ideas, (d) When asking for a general explanation." },
                    { day: "Day 4", question: "What is the primary purpose of Retrieval-Augmented Generation (RAG)? (a) To make the AI's responses more creative, (b) To reduce hallucinations by grounding the AI in provided sources, (c) To allow the AI to browse the live internet, (d) To make the AI's writing style more formal." },
                    { day: "Day 5", question: "According to the CCCEVI debugging playbook, if your prompt is too complex and the AI is skipping steps, what is the best first action to take? (a) Clarify, (b) Constrain, (c) Chunk, (d) Exemplify." }
                  ].map((quiz, index) => (
                    <div key={index} className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200 hover:shadow-lg transition-all duration-300">
                      <h4 className="text-lg font-semibold text-indigo-800 mb-2">{quiz.day}</h4>
                      <p className="text-gray-700 leading-relaxed">{quiz.question}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-400">
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">Reflection Questions</h3>
                <div className="space-y-4">
                  {[
                    { day: "Day 1", question: "Take a recent, vague query you used with an AI (e.g., \"explain photosynthesis\"). Rewrite it using the 6-part Perfect Prompt Blueprint. What differences do you expect in the output?" },
                    { day: "Day 2", question: "Describe a complex task in your professional life. How could you use the \"draft -> critique -> revise\" self-critique pattern to generate a high-quality document for this task?" },
                    { day: "Day 3", question: "Find a data-rich report or article online. Design a JSON schema that would be useful for extracting its key information automatically." },
                    { day: "Day 4", question: "Identify a situation where the information in your field changes rapidly. How could a RAG system be used to create a reliable chatbot for this domain? What sources would you use for the knowledge base?" },
                    { day: "Day 5", question: "Think of a prompt you've used that gave a poor result. Walk through the CCCEVI playbook to diagnose the failure and describe the specific changes you would make to improve it." }
                  ].map((reflection, index) => (
                    <div key={index} className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 border border-indigo-200 hover:shadow-lg transition-all duration-300">
                      <h4 className="text-lg font-semibold text-indigo-800 mb-2">{reflection.day}</h4>
                      <p className="text-gray-700 leading-relaxed">{reflection.question}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-600">
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">Capstone Project</h3>
                <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-xl p-8 border border-indigo-300">
                  <h4 className="text-xl font-semibold text-indigo-900 mb-4">Objective</h4>
                  <p className="text-gray-800 mb-6 leading-relaxed">
                    To demonstrate mastery of prompt engineering principles by creating a professional-grade "prompt pack" for a real-world use case relevant to your field.
                  </p>
                  
                  <h4 className="text-xl font-semibold text-indigo-900 mb-4">Task</h4>
                  <ol className="list-decimal list-inside space-y-3 ml-4 text-gray-800">
                    <li><strong>Select a Use Case:</strong> Choose a realistic and valuable task from your professional domain (e.g., generating a weekly project status report, creating a personalized lesson plan for a student, drafting a sales outreach email, writing a function to analyze a specific type of data).</li>
                    <li><strong>Develop the "Perfect Prompt":</strong> Using the 6-part blueprint, write a comprehensive, robust prompt to accomplish this task. This prompt should be heavily commented or documented to explain the function of each component.</li>
                    <li><strong>Create an Evaluation Rubric:</strong> Using the template provided in the course, create a specific 1-5 scale rubric to evaluate the quality of the output from your prompt. The criteria should be tailored to your use case.</li>
                    <li><strong>Build a Debugging Prompt:</strong> Create a meta-prompt (using the template from the Prompt Library) that can be used to diagnose and fix potential failures of your main prompt.</li>
                    <li><strong>Submission:</strong> Submit a single document containing:
                      <ul className="list-disc list-inside space-y-1 ml-6 mt-2">
                        <li>A clear description of your chosen use case.</li>
                        <li>Your final, annotated "Perfect Prompt."</li>
                        <li>Your custom Evaluation Rubric.</li>
                        <li>Your "Debugging Prompt."</li>
                        <li>An example of a "good" output generated by your prompt, along with its score based on your rubric.</li>
                      </ul>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2025 AI Prompt Engineering Course. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App

