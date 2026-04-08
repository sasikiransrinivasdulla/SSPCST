import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Tabs from '../components/Tabs';
import CodeBlock from '../components/CodeBlock';

const Experiment = () => {
  const { id } = useParams();

  const experimentDB = {
    '1': {
      title: "Command Reference",
      description: "Check all commands and options.",
      isOnlyText: true,
      textToShow: "Check all commands and options."
    },
    '2': {
      title: "Copy Multiple Files to Directory",
      description: "Shell script to copy multiple files into a given directory.",
      code: `#!/bin/bash

# Check minimum arguments
if [ $# -lt 2 ]; then
    echo "Usage: $0 file1 file2 ... destination_directory"
    exit 1
fi

# Last argument is destination
destination="\${!#}"

# Check if destination exists
if [ ! -d "$destination" ]; then
    echo "Error: Directory does not exist"
    exit 1
fi

# Copy files
for file in "\${@:1:$#-1}"
do
    cp "$file" "$destination"
    if [ $? -eq 0 ]; then
        echo "Copied $file"
    else
        echo "Failed to copy $file"
    fi
done`,
      language: "bash",
      filename: "copy_files.sh",
      output: `Copied file1.txt\nCopied file2.txt`,
      explanation: `Save:\nnano copy.sh\n\nPaste code and save using:\nCTRL + O → Enter → CTRL + X\n\nRun:\nchmod +x copy.sh\n./copy.sh file1.txt file2.txt mydir`
    },
    '3': {
      title: "Count Lines and Words in File",
      description: "Shell script to count number of lines and words in a file.",
      code: `#!/bin/bash

# Check argument
if [ $# -ne 1 ]; then
    echo "Usage: $0 filename"
    exit 1
fi

# Check file exists
if [ ! -f "$1" ]; then
    echo "File not found"
    exit 1
fi

# Count lines and words
line_count=$(wc -l < "$1")
word_count=$(wc -w < "$1")

echo "Lines: $line_count"
      echo "Words: $word_count"`,
      language: "bash",
      filename: "count.sh",
      output: `Lines: 5\nWords: 20`,
      explanation: `Save:\nnano count.sh\n\nPaste code and save using:\nCTRL + O → Enter → CTRL + X\n\nRun:\nchmod +x count.sh\n./count.sh file.txt`
    },
    '4': {
      title: "List Files in Directory",
      description: "Display all files in a given directory.",
      code: `#!/bin/bash

# Check argument
if [ $# -ne 1 ]; then
    echo "Usage: $0 directory"
    exit 1
fi

# Check directory exists
if [ ! -d "$1" ]; then
    echo "Directory not found"
    exit 1
fi

# List files
for file in "$1"/*
do
    if [ -f "$file" ]; then
        echo "$(basename "$file")"
    fi
done`,
      language: "bash",
      filename: "list.sh",
      output: `file1.txt\nfile2.txt\nnotes.txt`,
      explanation: `Save:\nnano list.sh\n\nPaste code and save:\nCTRL + O → Enter → CTRL + X\n\nRun:\nchmod +x list.sh\n./list.sh mydir`
    },
    '5': {
      title: "Shell Calculator",
      description: "Perform arithmetic operations using shell script.",
      code: `#!/bin/bash

# Check arguments
if [ $# -ne 3 ]; then
    echo "Usage: $0 option num1 num2"
    exit 1
fi

operation=$1
num1=$2
num2=$3

case $operation in
    -a) echo "Result: $((num1 + num2))" ;;
    -s) echo "Result: $((num1 - num2))" ;;
    -m) echo "Result: $((num1 * num2))" ;;
    
    -c) 
        if [ $num2 -eq 0 ]; then
            echo "Division by zero not allowed"
        else
            echo "Quotient: $((num1 / num2))"
        fi
        ;;
        
    -r) 
        if [ $num2 -eq 0 ]; then
            echo "Division by zero not allowed"
        else
            echo "Remainder: $((num1 % num2))"
        fi
        ;;
        
    *) echo "Invalid option" ;;
esac`,
      language: "bash",
      filename: "calc.sh",
      output: `./calc.sh -a 10 5\nResult: 15\n\n./calc.sh -c 10 2\nQuotient: 5\n\n./calc.sh -r 10 3\nRemainder: 1`,
      explanation: `Save:\nnano calc.sh\n\nPaste code and save:\nCTRL + O → Enter → CTRL + X\n\nRun:\nchmod +x calc.sh\n./calc.sh -a 10 5`
    },
    '6': {
      title: "Count Blanks in File",
      sections: [
        {
          subtitle: "6(a) USING STANDARD I/O",
          code: `#include <stdio.h>\n\nint main(int argc, char *argv[])\n{\n    FILE *filePointer;\n    char character;\n    int blankCount = 0;\n\n    if (argc != 2)\n    {\n        printf("Usage: %s filename\\n", argv[0]);\n        return 1;\n    }\n\n    filePointer = fopen(argv[1], "r");\n    if (filePointer == NULL)\n    {\n        printf("Error: Cannot open file\\n");\n        return 1;\n    }\n\n    while ((character = fgetc(filePointer)) != EOF)\n    {\n        if (character == ' ')\n            blankCount++;\n    }\n\n    fclose(filePointer);\n\n    printf("Number of blanks: %d\\n", blankCount);\n\n    return 0;\n}`,
          language: "c",
          filename: "blanks_std.c",
          output: `Number of blanks: 5`,
          explanation: `Save:\nnano blanks_std.c\n\nCompile:\ngcc blanks_std.c -o blanks_std\n\nRun:\n./blanks_std file.txt`
        },
        {
          subtitle: "6(b) USING SYSTEM CALLS",
          code: `#include <stdio.h>\n#include <fcntl.h>\n#include <unistd.h>\n\nint main(int argc, char *argv[])\n{\n    int fileDescriptor;\n    char character;\n    int blankCount = 0;\n\n    if (argc != 2)\n    {\n        printf("Usage: %s filename\\n", argv[0]);\n        return 1;\n    }\n\n    fileDescriptor = open(argv[1], O_RDONLY);\n    if (fileDescriptor < 0)\n    {\n        printf("Error: Cannot open file\\n");\n        return 1;\n    }\n\n    while (read(fileDescriptor, &character, 1) > 0)\n    {\n        if (character == ' ')\n            blankCount++;\n    }\n\n    close(fileDescriptor);\n\n    printf("Number of blanks: %d\\n", blankCount);\n\n    return 0;\n}`,
          language: "c",
          filename: "blanks_sys.c",
          output: `Number of blanks: 5`,
          explanation: `Save:\nnano blanks_sys.c\n\nCompile:\ngcc blanks_sys.c -o blanks_sys\n\nRun:\n./blanks_sys file.txt`
        }
      ]
    },
    '7': {
      title: "Simulation of OS Commands",
      sections: [
        {
          subtitle: "(a) CAT",
          code: `#include <stdio.h>\n#include <fcntl.h>\n#include <unistd.h>\n\nint main(int argc, char *argv[])\n{\n    int fileDescriptor;\n    char character;\n\n    if (argc != 2)\n    {\n        printf("Usage: %s filename\\n", argv[0]);\n        return 1;\n    }\n\n    fileDescriptor = open(argv[1], O_RDONLY);\n    if (fileDescriptor < 0)\n    {\n        printf("Error: Cannot open file\\n");\n        return 1;\n    }\n\n    while (read(fileDescriptor, &character, 1) > 0)\n    {\n        write(1, &character, 1);\n    }\n\n    close(fileDescriptor);\n    return 0;\n}`,
          language: "c",
          filename: "cat.c",
          output: `Hello World\nThis is a file`,
          explanation: `Save:\nnano cat.c\n\nCompile:\ngcc cat.c -o cat\n\nRun:\n./cat file.txt`
        },
        {
          subtitle: "(b) LS",
          code: `#include <stdio.h>\n#include <dirent.h>\n\nint main(int argc, char *argv[])\n{\n    DIR *directoryPointer;\n    struct dirent *entry;\n\n    if (argc != 2)\n    {\n        printf("Usage: %s directory\\n", argv[0]);\n        return 1;\n    }\n\n    directoryPointer = opendir(argv[1]);\n    if (directoryPointer == NULL)\n    {\n        printf("Error: Cannot open directory\\n");\n        return 1;\n    }\n\n    while ((entry = readdir(directoryPointer)) != NULL)\n    {\n        printf("%s\\n", entry->d_name);\n    }\n\n    closedir(directoryPointer);\n    return 0;\n}`,
          language: "c",
          filename: "ls.c",
          output: `file1.txt\nfile2.txt\nnotes.txt`,
          explanation: `Save:\nnano ls.c\n\nCompile:\ngcc ls.c -o ls\n\nRun:\n./ls mydir`
        },
        {
          subtitle: "(c) MV",
          code: `#include <stdio.h>\n#include <unistd.h>\n\nint main(int argc, char *argv[])\n{\n    if (argc != 3)\n    {\n        printf("Usage: %s source destination\\n", argv[0]);\n        return 1;\n    }\n\n    if (rename(argv[1], argv[2]) != 0)\n    {\n        printf("Error: Move failed\\n");\n        return 1;\n    }\n\n    printf("File moved successfully\\n");\n\n    return 0;\n}`,
          language: "c",
          filename: "mv.c",
          output: `File moved successfully`,
          explanation: `Save:\nnano mv.c\n\nCompile:\ngcc mv.c -o mv\n\nRun:\n./mv old.txt new.txt`
        }
      ]
    },
    '8': {
      title: "File Information using stat",
      code: `#include <stdio.h>\n#include <sys/stat.h>\n#include <unistd.h>\n#include <time.h>\n\nint main(int argc, char *argv[])\n{\n    struct stat fileStat;\n    int i;\n\n    if (argc < 2)\n    {\n        printf("Usage: %s file1 file2 ...\\n", argv[0]);\n        return 1;\n    }\n\n    for (i = 1; i < argc; i++)\n    {\n        if (stat(argv[i], &fileStat) == 0)\n        {\n            printf("Name: %s\\n", argv[i]);\n\n            if (S_ISREG(fileStat.st_mode))\n                printf("Type: Regular File\\n");\n            else if (S_ISDIR(fileStat.st_mode))\n                printf("Type: Directory\\n");\n            else\n                printf("Type: Other\\n");\n\n            printf("Links: %ld\\n", fileStat.st_nlink);\n            printf("Last Access: %s", ctime(&fileStat.st_atime));\n\n            printf("Permissions: ");\n            printf((fileStat.st_mode & S_IRUSR) ? "r" : "-");\n            printf((fileStat.st_mode & S_IWUSR) ? "w" : "-");\n            printf((fileStat.st_mode & S_IXUSR) ? "x" : "-");\n            printf("\\n\\n");\n        }\n        else\n        {\n            printf("Cannot access %s\\n\\n", argv[i]);\n        }\n    }\n\n    return 0;\n}`,
      language: "c",
      filename: "stat.c",
      output: `Name: file.txt\nType: Regular File\nLinks: 1\nLast Access: Wed Apr 10 10:20:30 2026\nPermissions: rwx`,
      explanation: `Save:\nnano stat.c\n\nCompile:\ngcc stat.c -o stat\n\nRun:\n./stat file.txt`
    },
    '9': {
      title: "Directory APIs Demo",
      code: `#include <stdio.h>\n#include <sys/stat.h>\n#include <dirent.h>\n#include <unistd.h>\n\nint main()\n{\n    DIR *directoryPointer;\n    struct dirent *entry;\n\n    if (mkdir("mydir", 0777) == 0)\n        printf("Directory created successfully\\n");\n    else\n        printf("Directory creation failed or already exists\\n");\n\n    directoryPointer = opendir("mydir");\n    if (directoryPointer == NULL)\n    {\n        printf("Cannot open directory\\n");\n        return 1;\n    }\n\n    printf("Directory opened successfully\\n");\n\n    printf("Contents of directory:\\n");\n    while ((entry = readdir(directoryPointer)) != NULL)\n    {\n        printf("%s\\n", entry->d_name);\n    }\n\n    closedir(directoryPointer);\n    printf("Directory closed successfully\\n");\n\n    if (rmdir("mydir") == 0)\n        printf("Directory removed successfully\\n");\n    else\n        printf("Directory removal failed\\n");\n\n    return 0;\n}`,
      language: "c",
      filename: "dir.c",
      output: `Directory created successfully\nDirectory opened successfully\nContents of directory:\n.\n..\nDirectory closed successfully\nDirectory removed successfully`,
      explanation: `Save:\nnano dir.c\n\nCompile:\ngcc dir.c -o dir\n\nRun:\n./dir`
    },
    '10': {
      title: "Command Pipe (ls | wc -l)",
      code: `#include <stdio.h>\n#include <unistd.h>\n#include <sys/types.h>\n\nint main()\n{\n    int pipeFD[2];\n    pid_t processID;\n\n    pipe(pipeFD);\n    processID = fork();\n\n    if (processID > 0)\n    {\n        close(pipeFD[0]);\n        dup2(pipeFD[1], 1);\n        close(pipeFD[1]);\n\n        execlp("ls", "ls", NULL);\n    }\n    else\n    {\n        close(pipeFD[1]);\n        dup2(pipeFD[0], 0);\n        close(pipeFD[0]);\n\n        execlp("wc", "wc", "-l", NULL);\n    }\n\n    return 0;\n}`,
      language: "c",
      filename: "pipe.c",
      output: `5`,
      explanation: `Save:\nnano pipe.c\n\nCompile:\ngcc pipe.c -o pipe\n\nRun:\n./pipe`
    },
    '11': {
      title: "Two-Way Communication",
      sections: [
        {
          subtitle: "11(a) Two-Way Communication (Pipes)",
          code: `#include <stdio.h>\n#include <unistd.h>\n#include <string.h>\n\nint main()\n{\n    int pipe1[2], pipe2[2];\n    char parentMsg[] = "Hello from parent";\n    char childMsg[] = "Hello from child";\n    char buffer[100];\n\n    pipe(pipe1);\n    pipe(pipe2);\n\n    if (fork() > 0)\n    {\n        close(pipe1[0]);\n        write(pipe1[1], parentMsg, strlen(parentMsg) + 1);\n\n        close(pipe2[1]);\n        read(pipe2[0], buffer, sizeof(buffer));\n\n        printf("Parent received: %s\\n", buffer);\n\n        close(pipe1[1]);\n        close(pipe2[0]);\n    }\n    else\n    {\n        close(pipe1[1]);\n        read(pipe1[0], buffer, sizeof(buffer));\n\n        printf("Child received: %s\\n", buffer);\n\n        close(pipe2[0]);\n        write(pipe2[1], childMsg, strlen(childMsg) + 1);\n\n        close(pipe1[0]);\n        close(pipe2[1]);\n    }\n\n    return 0;\n}`,
          language: "c",
          filename: "twopipe.c",
          output: `Child received: Hello from parent\nParent received: Hello from child`,
          explanation: `Save:\nnano twopipe.c\n\nCompile:\ngcc twopipe.c -o twopipe\n\nRun:\n./twopipe`
        },
        {
          subtitle: "11(b) Bidirectional Communication (socketpair)",
          code: `#include <stdio.h>\n#include <sys/socket.h>\n#include <unistd.h>\n#include <string.h>\n\nint main()\n{\n    int socketFD[2];\n    char parentMsg[] = "Hello from parent";\n    char childMsg[] = "Hello from child";\n    char buffer[100];\n\n    socketpair(AF_UNIX, SOCK_STREAM, 0, socketFD);\n\n    if (fork() > 0)\n    {\n        close(socketFD[1]);\n\n        write(socketFD[0], parentMsg, strlen(parentMsg) + 1);\n        read(socketFD[0], buffer, sizeof(buffer));\n\n        printf("Parent received: %s\\n", buffer);\n\n        close(socketFD[0]);\n    }\n    else\n    {\n        close(socketFD[0]);\n\n        read(socketFD[1], buffer, sizeof(buffer));\n        printf("Child received: %s\\n", buffer);\n\n        write(socketFD[1], childMsg, strlen(childMsg) + 1);\n\n        close(socketFD[1]);\n    }\n\n    return 0;\n}`,
          language: "c",
          filename: "socket.c",
          output: `Child received: Hello from parent\nParent received: Hello from child`,
          explanation: `Save:\nnano socket.c\n\nCompile:\ngcc socket.c -o socket\n\nRun:\n./socket`
        }
      ]
    },
    '12': {
      title: "Process Creation using fork()",
      code: `#include <stdio.h>\n#include <unistd.h>\n#include <sys/types.h>\n\nint main()\n{\n    pid_t processID;\n\n    processID = fork();\n\n    if (processID > 0)\n    {\n        printf("Parent Process\\n");\n        printf("Parent PID: %d\\n", getpid());\n        printf("Child PID: %d\\n", processID);\n    }\n    else if (processID == 0)\n    {\n        printf("Child Process\\n");\n        printf("Child PID: %d\\n", getpid());\n        printf("Parent PID: %d\\n", getppid());\n    }\n    else\n    {\n        printf("Fork failed\\n");\n    }\n\n    return 0;\n}`,
      language: "c",
      filename: "fork.c",
      output: `Parent Process\nParent PID: 1200\nChild PID: 1201\n\nChild Process\nChild PID: 1201\nParent PID: 1200`,
      explanation: `Save:\nnano fork.c\n\nCompile:\ngcc fork.c -o fork\n\nRun:\n./fork`
    },
    '13': {
      title: "Zombie Process",
      code: `#include <stdio.h>\n#include <unistd.h>\n#include <sys/types.h>\n#include <stdlib.h>\n\nint main()\n{\n    pid_t processID;\n\n    processID = fork();\n\n    if (processID == 0)\n    {\n        printf("Child process exiting\\n");\n        exit(0);\n    }\n    else if (processID > 0)\n    {\n        printf("Parent process sleeping\\n");\n        sleep(20);\n    }\n    else\n    {\n        printf("Fork failed\\n");\n    }\n\n    return 0;\n}`,
      language: "c",
      filename: "zombie.c",
      output: `Parent process sleeping\nChild process exiting`,
      explanation: `Save:\nnano zombie.c\n\nCompile:\ngcc zombie.c -o zombie\n\nRun:\n./zombie`
    },
    '14': {
      title: "Orphan Process",
      code: `#include <stdio.h>\n#include <unistd.h>\n#include <sys/types.h>\n\nint main()\n{\n    pid_t processID;\n\n    processID = fork();\n\n    if (processID > 0)\n    {\n        printf("Parent process exiting\\n");\n    }\n    else if (processID == 0)\n    {\n        sleep(5);\n\n        printf("Child process\\n");\n        printf("Child PID: %d\\n", getpid());\n        printf("New Parent PID: %d\\n", getppid());\n    }\n    else\n    {\n        printf("Fork failed\\n");\n    }\n\n    return 0;\n}`,
      language: "c",
      filename: "orphan.c",
      output: `Parent process exiting\nChild process\nChild PID: 1201\nNew Parent PID: 1`,
      explanation: `Save:\nnano orphan.c\n\nCompile:\ngcc orphan.c -o orphan\n\nRun:\n./orphan`
    },
    '15': {
      title: "Real-Time Clock",
      code: `#include <stdio.h>\n#include <time.h>\n#include <unistd.h>\n\nint main()\n{\n    time_t currentTime;\n    struct tm *timeInfo;\n\n    while (1)\n    {\n        time(&currentTime);\n        timeInfo = localtime(&currentTime);\n\n        printf("Current Time: %s", asctime(timeInfo));\n\n        sleep(60);\n    }\n\n    return 0;\n}`,
      language: "c",
      filename: "time.c",
      output: `Current Time: Wed Apr 10 10:30:00 2026\nCurrent Time: Wed Apr 10 10:31:00 2026`,
      explanation: `Save:\nnano time.c\n\nCompile:\ngcc time.c -o time\n\nRun:\n./time`
    },
    '16': {
      title: "Count Files in Directory",
      code: `#!/bin/bash\n\n# Check argument\nif [ $# -ne 1 ]; then\n    echo "Usage: $0 directory"\n    exit 1\nfi\n\n# Check directory exists\nif [ ! -d "$1" ]; then\n    echo "Directory not found"\n    exit 1\nfi\n\ncount=0\n\nfor file in "$1"/*\ndo\n    if [ -f "$file" ]; then\n        count=$((count + 1))\n    fi\ndone\n\necho "Number of files: $count"`,
      language: "bash",
      filename: "count_files.sh",
      output: `Number of files: 5`,
      explanation: `Save:\nnano count_files.sh\n\nRun:\nchmod +x count_files.sh\n./count_files.sh mydir`
    },
    '17': {
      title: "Reverse File Content",
      code: `#!/bin/bash\n\n# Check argument\nif [ $# -ne 1 ]; then\n    echo "Usage: $0 filename"\n    exit 1\nfi\n\n# Check file exists\nif [ ! -f "$1" ]; then\n    echo "File not found"\n    exit 1\nfi\n\n# Reverse content\nrev "$1"`,
      language: "bash",
      filename: "reverse.sh",
      output: `olleH\ndlroW`,
      explanation: `Save:\nnano reverse.sh\n\nRun:\nchmod +x reverse.sh\n./reverse.sh file.txt`
    }
  };

  const experimentData = experimentDB[id] || {
    title: `Experiment ${id.padStart(2, '0')} Details`,
    description: "Detailed breakdown and implementation for the selected lab experiment.",
    code: "",
    language: "bash",
    filename: "script.sh"
  };

  const renderExperimentContent = (data) => {
    if (data.isOnlyText) {
      return (
        <div className="p-6 text-center text-[#888888] font-mono text-sm">
          {data.textToShow}
        </div>
      );
    }

    const tabData = [
      {
        label: "Code",
        content: <CodeBlock 
          code={data.code} 
          language={data.language} 
          filename={data.filename} 
        />
      },
      {
        label: "Output",
        content: (
          <div className="p-6 bg-[#0a0a0a] min-h-[300px] flex items-start justify-start text-[#7a7a7a] font-mono text-[13px] leading-[1.6] whitespace-pre-wrap">
            {data.output || '// Execution output will appear here'}
          </div>
        )
      },
      {
        label: "Explanation",
        content: (
          <div className="p-6 bg-[#0a0a0a] min-h-[300px] text-[#7a7a7a] font-mono text-[13px] leading-[1.6] whitespace-pre-wrap">
            {data.explanation || '// Explanation will appear here'}
          </div>
        )
      }
    ];

    return <Tabs tabs={tabData} />;
  };

  return (
    <div className="max-w-[800px] mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Area */}
      <div className="mb-12">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-xs font-mono text-[#888888] hover:text-white transition-colors mb-10 group uppercase tracking-[0.15em]"
        >
          <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
          Back
        </Link>
        <h1 className="text-2xl font-light text-white tracking-wide">{experimentData.title}</h1>
      </div>

      {/* Main Content Area */}
      <div className="space-y-10">
        {experimentData.sections ? (
          experimentData.sections.map((section, idx) => (
            <section key={idx} className="bg-[#0a0a0a] rounded-[20px] border border-[#1a1a1a] p-6 shadow-sm">
              <h2 className="text-[13px] font-medium text-[#7a7a7a] mb-6 tracking-[0.05em] uppercase">
                {section.subtitle}
              </h2>
              {renderExperimentContent(section)}
            </section>
          ))
        ) : (
          <section className="bg-[#0a0a0a] rounded-[20px] border border-[#1a1a1a] p-6 shadow-sm">
            {renderExperimentContent(experimentData)}
          </section>
        )}
      </div>

    </div>
  );
};

export default Experiment;
