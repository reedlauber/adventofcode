package day03

import (
	"fmt"

	"github.com/spf13/cobra"
)

var Day03Cmd = &cobra.Command{
  Use:   "day3",
  Short: "Runs AoC solutions for 2024, day 3",
  Run: func(cmd *cobra.Command, args []string) {
		fmt.Println("2024, Day 3")
  },
}

func init() {
  Day03Cmd.AddCommand(Step1Cmd)
  Day03Cmd.AddCommand(Step2Cmd)
}
