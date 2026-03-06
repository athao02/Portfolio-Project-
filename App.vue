<template>
  <section>
    <h1>project</h1>
    <p>A few things I've built while learning</p>
    <!--
    - <ul>: unorder list = bulleted list
    - <ol>: ordered list = number list 
    - <li>: list item
      -->
      <ul class="project-class">
        <li v-for="project in projects"
        :key="project.id"
        class="project-item"
        >
         <div>{{ project.name }} </div> 
         <div>{{ project.desc }}</div>
         <span>{{ project.tag }}</span>
         <!-- span is an -->
        </li>
      </ul>
        </section>
</template>

<script setup>
const projects=[
  { id:1,
    name: "lorem",
    desc: "desc",
    tag:"vue 3"
  },
  { id: 2,
    name: "lorem",
    desc: "desc",
    tag:"vue 3"
  },
  { id:3,
    name: "lorem",
    desc: "desc",
    tag:"vue 3"
  },
  { id:4,
    name: "lorem",
    desc: "desc",
    tag:"vue 3"
  }
]
</script>

<style>
.project-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 560px;
}
.project-item {
  padding: 1.2rem 1.4rem;
  background-color: aqua;
  border: 1px solid;
  border-radius: 8px;
  margin-bottom: 14px;
}
</style>