
import os

from dotenv import load_dotenv
from typing import Annotated
from typing_extensions import TypedDict

from langchain_groq import ChatGroq
from langchain_tavily import TavilySearch
from langchain.tools import tool

from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages
from langgraph.prebuilt import ToolNode, tools_condition
from langgraph.checkpoint.memory import MemorySaver


# Load environment variables
load_dotenv()


# State
class State(TypedDict):
    message: Annotated[list, add_messages]


# LLM
llm = ChatGroq(
    model="openai/gpt-oss-120b",
    temperature=0
)


# Tavily Search Tool
tavily_tool = TavilySearch(max_results=3)


# Custom Tool
@tool
def multiply(a: int, b: int) -> int:
    """Multiply two numbers and return the result."""
    return a * b


# Register Tools
tools = [tavily_tool, multiply]

llm_with_tool = llm.bind_tools(tools)


# Agent Node
def tool_agent(state: State):
    return {
        "message": [
            llm_with_tool.invoke(state["message"])
        ]
    }


# Memory
memory = MemorySaver()


# Build Graph
builder = StateGraph(State)

builder.add_node("llm_with_tool", tool_agent)

builder.add_node(
    "tools",
    ToolNode(tools=tools, messages_key="message")
)

builder.add_edge(START, "llm_with_tool")

builder.add_conditional_edges(
    "llm_with_tool",
    lambda state: tools_condition(
        state,
        messages_key="message"
    )
)

builder.add_edge("tools", "llm_with_tool")


# Compile Agent
graph = builder.compile(checkpointer=memory)
